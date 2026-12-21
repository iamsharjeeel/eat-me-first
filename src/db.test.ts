import {describe,it,expect} from "vitest";
import {addDays,daysLeft,expiryFor,isoDay,planStorageMove,consumeQuantity,convertQuantity,type Food} from "./db";

const base:Food={id:1,name:"Chicken breast",qty:500,unit:"g",place:"Fridge",added:"2026-01-01",expires:"2026-01-03",price:0.02,category:"Meat"};

describe("date-only calendar helpers",()=>{
  it("crosses a month boundary",()=>expect(addDays("2026-01-30",3)).toBe("2026-02-02"));
  it("handles leap day",()=>expect(addDays("2024-02-28",1)).toBe("2024-02-29"));
  it("handles year boundaries",()=>expect(addDays("2026-12-31",1)).toBe("2027-01-01"));
  it("rejects impossible dates",()=>expect(()=>addDays("2026-02-30",1)).toThrow());
  it("rejects fractional day offsets",()=>expect(()=>addDays("2026-01-01",1.5)).toThrow());
  it("calculates date differences against an explicit today",()=>expect(daysLeft("2026-03-01","2026-02-27")).toBe(2));
  it("uses local calendar date for today",()=>expect(isoDay(new Date(2024,1,29))).toBe("2024-02-29"));
});

describe("shelf-life estimates",()=>{
  it("uses two days for chilled chicken",()=>expect(daysLeft(expiryFor("chicken","Fridge","2026-01-01"),"2026-01-01")).toBe(2));
  it("gives chicken a longer freezer estimate",()=>expect(daysLeft(expiryFor("chicken","Freezer","2026-01-01"),"2026-01-01")).toBe(270));
  it("uses one year for pantry rice",()=>expect(daysLeft(expiryFor("rice","Pantry","2026-01-01"),"2026-01-01")).toBe(365));
});

describe("freezer lifecycle",()=>{
  it("preserves remaining chilled life when freezing",()=>{
    const frozen=planStorageMove(base,"Freezer","2026-01-02");
    expect(frozen.place).toBe("Freezer"); expect(frozen.preFreezeDaysLeft).toBe(1);
    expect(frozen.expires).toBe("2026-09-29");
  });
  it("thaws into the fridge with a maximum two-day planning window",()=>{
    const frozen=planStorageMove(base,"Freezer","2026-01-02");
    const thawed=planStorageMove(frozen,"Fridge","2026-02-01");
    expect(thawed.place).toBe("Fridge"); expect(thawed.expires).toBe("2026-02-02");
    expect(thawed.frozenAt).toBeUndefined(); expect(thawed.preFreezeDaysLeft).toBeUndefined();
  });
  it("does not extend an item that was already expired when frozen",()=>{
    const expired={...base,expires:"2026-01-01"};
    expect(planStorageMove(expired,"Freezer","2026-01-02").preFreezeDaysLeft).toBe(1);
  });
});

describe("quantity and value calculations",()=>{
  it("converts grams to kilograms",()=>expect(convertQuantity(1000,"g","kg")).toBe(1));
  it("converts cups to tablespoons",()=>expect(convertQuantity(1,"cup","tbsp")).toBe(16));
  it("refuses incompatible units",()=>expect(convertQuantity(1,"bag","g")).toBeNull());
  it("deducts a converted amount and calculates proportional cost",()=>{
    const result=consumeQuantity(base,250,"g");
    expect(result.remaining).toBe(250); expect(result.value).toBe(0.01);
  });
  it("rejects over-consumption",()=>expect(()=>consumeQuantity(base,600,"g")).toThrow(/Not enough/));
  it("rejects non-positive consumption",()=>expect(()=>consumeQuantity(base,0,"g")).toThrow());
});
