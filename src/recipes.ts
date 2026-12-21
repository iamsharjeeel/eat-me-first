export type Recipe={name:string;time:number;tags:string[];ingredients:{name:string;qty:number;unit:string}[];steps:string[]};
const r=(name:string,time:number,tags:string[],ingredients:[string,number,string][],steps:string[]):Recipe=>({name,time,tags,ingredients:ingredients.map(([name,qty,unit])=>({name,qty,unit})),steps});
export const recipes:Recipe[]=[
r("Creamy spinach pasta",20,["Quick","Vegetarian"],[["Pasta",200,"g"],["Spinach",1,"bag"],["Milk",100,"ml"],["Cheddar",50,"g"]],["Boil pasta until just tender.","Wilt spinach in a pan.","Stir in milk and grated cheddar.","Toss pasta through the sauce and season."]),
r("Chicken fried rice",25,["Quick"],[["Chicken breast",250,"g"],["Rice",200,"g"],["Eggs",2,"pcs"],["Carrots",1,"pcs"]],["Cook rice and let it steam dry.","Cook diced chicken through in a hot pan.","Add carrot and scrambled egg.","Fold through rice and season."]),
r("Tomato cheddar omelette",12,["Quick","Vegetarian"],[["Eggs",3,"pcs"],["Tomatoes",1,"pcs"],["Cheddar",30,"g"]],["Beat eggs with salt.","Soften chopped tomato in a pan.","Add eggs and cook gently.","Add cheddar, fold and serve."]),
r("Salmon rice bowls",25,["High protein"],[["Salmon",2,"fillets"],["Rice",150,"g"],["Spinach",1,"bag"]],["Cook rice.","Pan-sear salmon until safely cooked through.","Wilt spinach.","Serve together."]),
r("Loaded baked potatoes",50,["Vegetarian"],[["Potatoes",2,"pcs"],["Cheddar",50,"g"],["Greek yogurt",2,"tbsp"]],["Bake potatoes at 200°C until soft.","Split and fluff the centres.","Top with cheddar and melt.","Finish with yogurt."]),
r("Beef and tomato pasta",30,["Family"],[["Ground beef",250,"g"],["Pasta",200,"g"],["Tomatoes",2,"pcs"]],["Boil pasta.","Brown beef thoroughly.","Add chopped tomatoes and simmer.","Combine and serve."]),
r("Apple yogurt bowl",5,["Breakfast","Vegetarian"],[["Apples",1,"pcs"],["Greek yogurt",1,"cup"]],["Slice the apple.","Spoon yogurt into a bowl.","Top with apple and cinnamon."]),
r("Mushroom spinach toast",15,["Quick","Vegetarian"],[["Mushrooms",1,"pack"],["Spinach",1,"bag"],["Bread",2,"slices"]],["Toast the bread.","Brown sliced mushrooms.","Add spinach and cook until wilted.","Pile onto toast."]),
r("Chicken and carrot soup",35,["Comfort"],[["Chicken breast",200,"g"],["Carrots",2,"pcs"],["Potatoes",1,"pcs"]],["Dice chicken and vegetables.","Simmer in stock until vegetables soften and chicken is cooked.","Season and serve hot."]),
r("Cheesy tomato toast",10,["Quick","Vegetarian"],[["Bread",2,"slices"],["Tomatoes",1,"pcs"],["Cheddar",40,"g"]],["Toast bread lightly.","Top with sliced tomato and cheddar.","Grill until cheese bubbles."]),
r("Spinach egg scramble",10,["Breakfast","Quick"],[["Eggs",2,"pcs"],["Spinach",1,"bag"],["Butter",1,"tbsp"]],["Wilt spinach in butter.","Whisk eggs and pour into pan.","Stir gently until softly set."]),
r("Beef potato hash",25,["Family"],[["Ground beef",200,"g"],["Potatoes",2,"pcs"],["Onions",1,"pcs"]],["Dice and parboil potatoes.","Brown beef in a skillet.","Add potatoes and onion; cook until tender."]),
r("Mushroom cheddar omelette",15,["Quick","Vegetarian"],[["Eggs",3,"pcs"],["Mushrooms",1,"pack"],["Cheddar",30,"g"]],["Brown sliced mushrooms.","Pour beaten eggs into pan.","Add cheddar and fold when set."]),
r("Lemon salmon tray",25,["High protein"],[["Salmon",2,"fillets"],["Lemons",1,"pcs"],["Carrots",2,"pcs"]],["Heat oven to 200°C.","Roast carrot until nearly tender.","Add salmon and lemon; bake until safely cooked."]),
r("Banana breakfast toast",8,["Breakfast"],[["Bread",2,"slices"],["Bananas",1,"pcs"],["Butter",1,"tbsp"]],["Toast bread.","Spread a little butter.","Top with sliced banana."]),
r("Carrot apple salad",10,["Vegetarian"],[["Carrots",2,"pcs"],["Apples",1,"pcs"],["Lemons",1,"pcs"]],["Grate carrot and apple.","Squeeze lemon over the salad.","Toss and serve chilled."]),
r("Tomato rice skillet",20,["Vegetarian","One pan"],[["Rice",150,"g"],["Tomatoes",2,"pcs"],["Black beans",1,"cans"]],["Cook rice.","Warm chopped tomatoes and drained beans in a skillet.","Fold in rice and season."]),
r("Cheesy mushroom pasta",20,["Quick","Vegetarian"],[["Pasta",200,"g"],["Mushrooms",1,"pack"],["Cheddar",40,"g"]],["Boil pasta.","Brown mushrooms.","Add a splash of pasta water and cheddar.","Toss together."]),
r("Chicken spinach skillet",20,["High protein"],[["Chicken breast",250,"g"],["Spinach",1,"bag"],["Butter",1,"tbsp"]],["Cut chicken into even pieces.","Cook thoroughly in a skillet.","Add spinach and butter; wilt and season."]),
r("Potato egg breakfast hash",25,["Breakfast"],[["Potatoes",2,"pcs"],["Eggs",2,"pcs"],["Butter",1,"tbsp"]],["Dice and parboil potatoes.","Pan-fry in butter until golden.","Add eggs and cook until set."]),
r("Yogurt apple pancakes",20,["Breakfast"],[["Greek yogurt",1,"cup"],["Apples",1,"pcs"],["Eggs",1,"pcs"]],["Mix yogurt and egg into a thick batter.","Fold in grated apple.","Cook small pancakes on a lightly greased pan."]),
r("Garlic butter peas",10,["Side","Vegetarian"],[["Peas",1,"bag"],["Butter",1,"tbsp"]],["Heat peas until piping hot.","Toss with butter and seasoning.","Serve as a quick side."]),
r("Lemon butter salmon",18,["High protein"],[["Salmon",2,"fillets"],["Lemons",1,"pcs"],["Butter",1,"tbsp"]],["Pan-sear salmon until safely cooked.","Melt butter with lemon juice.","Spoon sauce over fish."]),
r("Black bean tomato bowls",15,["Vegetarian"],[["Black beans",1,"cans"],["Tomatoes",2,"pcs"],["Rice",150,"g"]],["Cook rice.","Warm drained beans with chopped tomatoes.","Serve over rice."]),
r("Warm spinach potato salad",25,["Vegetarian"],[["Potatoes",2,"pcs"],["Spinach",1,"bag"],["Butter",1,"tbsp"]],["Boil potatoes until tender.","Drain and toss with butter.","Fold through spinach until just wilted."])
];
