import Dexie, { type Table } from "dexie";

export type Place = "Fridge" | "Freezer" | "Pantry";
export type Food = {
  id?: number; name: string; qty: number; unit: string; place: Place;
  added: string; expires: string;
  /** Cost per stored unit (e.g. dollars per g when unit is g). */
  price: number; category: string;
  frozenAt?: string; preFreezeDaysLeft?: number;
};
export type Log = { id?: number; name: string; qty: number; unit: string; kind: "used" | "wasted"; at: string; value: number };
export type Shopping = { id?: number; name: string; qty: number; unit: string; done: boolean };

class KitchenDB extends Dexie {
  foods!: Table<Food, number>; logs!: Table<Log, number>; shopping!: Table<Shopping, number>;
  constructor() {
    super("eat-me-first");
    this.version(1).stores({ foods:"++id,name,place,expires", logs:"++id,kind,at", shopping:"++id,name,done" });
    this.version(2).stores({ foods:"++id,name,place,expires", logs:"++id,kind,at", shopping:"++id,name,done" }).upgrade(async tx => {
      await tx.table("foods").toCollection().modify((food: Food) => {
        if (food.frozenAt === undefined) delete food.frozenAt;
        if (food.preFreezeDaysLeft === undefined) delete food.preFreezeDaysLeft;
      });
    });
  }
}
export const db = new KitchenDB();

/** Date-only helpers use UTC calendar arithmetic to avoid DST and timezone drift. */
export const isoDay = (date = new Date()) => {
  const y = date.getFullYear(), m = String(date.getMonth()+1).padStart(2,"0"), d = String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
};
const parseDay = (day: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error(`Invalid date: ${day}`);
  const [y,m,d] = day.split("-").map(Number), date = new Date(Date.UTC(y,m-1,d));
  if (date.getUTCFullYear()!==y || date.getUTCMonth()!==m-1 || date.getUTCDate()!==d) throw new Error(`Invalid date: ${day}`);
  return date;
};
export const addDays = (day: string, amount: number) => {
  if (!Number.isInteger(amount)) throw new Error("Day offset must be an integer");
  const date = parseDay(day); date.setUTCDate(date.getUTCDate()+amount);
  return date.toISOString().slice(0,10);
};
export const daysLeft = (day: string, today = isoDay()) => Math.round((parseDay(day).getTime()-parseDay(today).getTime())/86400000);

export const shelfLifeDays: Record<string, Partial<Record<Place, number>>> = {
  milk:{Fridge:7,Freezer:90,Pantry:0}, eggs:{Fridge:28,Freezer:365,Pantry:0},
  chicken:{Fridge:2,Freezer:270,Pantry:0},"chicken breast":{Fridge:2,Freezer:270,Pantry:0},
  beef:{Fridge:3,Freezer:270,Pantry:0},"ground beef":{Fridge:2,Freezer:120,Pantry:0},
  spinach:{Fridge:5,Freezer:270,Pantry:0},lettuce:{Fridge:7,Freezer:0,Pantry:0},
  tomatoes:{Fridge:7,Freezer:90,Pantry:5},cheese:{Fridge:21,Freezer:180,Pantry:0},
  cheddar:{Fridge:21,Freezer:180,Pantry:0},yogurt:{Fridge:14,Freezer:60,Pantry:0},
  "greek yogurt":{Fridge:14,Freezer:60,Pantry:0},bread:{Fridge:5,Freezer:90,Pantry:5},
  rice:{Fridge:0,Freezer:0,Pantry:365},pasta:{Fridge:0,Freezer:0,Pantry:730},
  carrots:{Fridge:21,Freezer:270,Pantry:14},apples:{Fridge:28,Freezer:180,Pantry:7},
  bananas:{Fridge:5,Freezer:90,Pantry:5},potatoes:{Fridge:0,Freezer:0,Pantry:30},
  butter:{Fridge:30,Freezer:180,Pantry:0},salmon:{Fridge:2,Freezer:90,Pantry:0},
  mushrooms:{Fridge:5,Freezer:270,Pantry:0},peas:{Fridge:5,Freezer:270,Pantry:0},
  lemons:{Fridge:21,Freezer:120,Pantry:7},"black beans":{Fridge:0,Freezer:0,Pantry:730}
};
export const shelfLifeFor = (name: string, place: Place) => {
  const entry = shelfLifeDays[name.toLowerCase().trim()];
  const days = entry?.[place];
  return days && days > 0 ? days : place==="Freezer" ? 180 : place==="Pantry" ? 30 : 7;
};
export const expiryFor = (name: string, place: Place, from = isoDay()) => addDays(from,shelfLifeFor(name,place));

/**
 * Freezing pauses the countdown of the original chilled item and gives it a
 * separate freezer storage window. On thaw, the original remaining life is
 * restored but capped at 2 days in the fridge as a conservative planning rule.
 * These are planning estimates, not food-safety guarantees.
 */
export const planStorageMove = (food: Food, to: Place, today = isoDay()): Food => {
  if (food.place===to) return food;
  if (to==="Freezer" && food.place!=="Freezer") {
    const remaining=daysLeft(food.expires,today);
    if(remaining<0) throw new Error("Expired food should not be frozen for later use");
    const safeRemaining=Math.max(1,remaining);
    return {...food,place:to,frozenAt:today,preFreezeDaysLeft:safeRemaining,expires:expiryFor(food.name,"Freezer",today)};
  }
  if (food.place==="Freezer" && to!=="Freezer") {
    const thawWindow=Math.max(1,Math.min(food.preFreezeDaysLeft ?? 2,2));
    const {frozenAt:_f,preFreezeDaysLeft:_r,...rest}=food;
    return {...rest,place:to,expires:addDays(today,thawWindow)};
  }
  return {...food,place:to,expires:expiryFor(food.name,to,today)};
};

const unitFactors: Record<string,{dimension:string;factor:number}> = {
  g:{dimension:"mass",factor:1},gram:{dimension:"mass",factor:1},grams:{dimension:"mass",factor:1},
  kg:{dimension:"mass",factor:1000},ml:{dimension:"volume",factor:1},milliliter:{dimension:"volume",factor:1},
  l:{dimension:"volume",factor:1000},liter:{dimension:"volume",factor:1000},
  tsp:{dimension:"volume",factor:5},teaspoon:{dimension:"volume",factor:5},
  tbsp:{dimension:"volume",factor:15},tablespoon:{dimension:"volume",factor:15},
  cup:{dimension:"volume",factor:240},cups:{dimension:"volume",factor:240},
  pcs:{dimension:"count",factor:1},pc:{dimension:"count",factor:1},piece:{dimension:"count",factor:1},pieces:{dimension:"count",factor:1},
  item:{dimension:"count",factor:1},items:{dimension:"count",factor:1}
};
export const convertQuantity = (quantity:number, from:string, to:string):number|null => {
  const a=unitFactors[from.toLowerCase()],b=unitFactors[to.toLowerCase()];
  if (!a || !b || a.dimension!==b.dimension) return from.toLowerCase()===to.toLowerCase()?quantity:null;
  return quantity*a.factor/b.factor;
};
export const availableQuantity = (food:Food, unit:string) => convertQuantity(food.qty,food.unit,unit);
export const consumeQuantity = (food:Food, amount:number, unit:string) => {
  if (!Number.isFinite(amount)||amount<=0) throw new Error("Quantity to consume must be positive");
  const inStock=availableQuantity(food,unit);
  if (inStock===null) throw new Error(`Cannot convert ${food.unit} to ${unit}`);
  if (inStock+1e-9<amount) throw new Error(`Not enough ${food.name}: need ${amount} ${unit}, have ${inStock.toFixed(2)} ${unit}`);
  const stockUnits=convertQuantity(amount,unit,food.unit);
  if (stockUnits===null) throw new Error("Incompatible units");
  const remaining=Math.max(0,food.qty-stockUnits);
  const value=food.qty>0?food.price*(stockUnits/food.qty):0;
  return {remaining,value};
};

export async function moveFood(id:number,to:Place,today=isoDay()) {
  await db.transaction("rw",db.foods,async()=>{const food=await db.foods.get(id);if(!food)throw new Error("Food item no longer exists");await db.foods.put({...planStorageMove(food,to,today),id});});
}
export async function seed() {
  // The read/write transaction serializes concurrent StrictMode effect calls:
  // only the first caller sees an empty table and inserts the sample rows.
  await db.transaction("rw",db.foods,async()=>{
    if(await db.foods.count())return;
    const rows:[string,number,string,Place,number][]=[
      ["Milk",1,"carton","Fridge",4.5],["Chicken breast",500,"g","Fridge",0.016],["Spinach",1,"bag","Fridge",3],
      ["Eggs",6,"pcs","Fridge",0.53],["Greek yogurt",2,"cups","Fridge",2.5],["Tomatoes",4,"pcs","Fridge",0.5],
      ["Cheddar",200,"g","Fridge",0.018],["Carrots",5,"pcs","Fridge",0.3],["Salmon",2,"fillets","Freezer",6],
      ["Peas",1,"bag","Freezer",3],["Rice",1,"kg","Pantry",3],["Pasta",2,"packs","Pantry",2],
      ["Potatoes",4,"pcs","Pantry",0.5],["Apples",3,"pcs","Pantry",0.67],["Bread",1,"loaf","Pantry",2.5],
      ["Butter",1,"block","Fridge",3],["Lemons",2,"pcs","Fridge",0.75],["Mushrooms",1,"pack","Fridge",2],
      ["Ground beef",400,"g","Freezer",0.018],["Black beans",2,"cans","Pantry",1.25]
    ];
    for(const [name,qty,unit,place,price] of rows){
      const age=name==="Spinach"?4:name==="Chicken breast"?1:name==="Milk"?5:0,added=addDays(isoDay(),-age);
      await db.foods.add({name,qty,unit,place,added,expires:expiryFor(name,place,added),price,category:"General"});
    }
  });
}
