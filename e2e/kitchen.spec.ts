import {test,expect} from "@playwright/test";

test("sample kitchen seeds exactly 20 items once on mobile",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("button",{name:"Kitchen"}).click();
  await expect(page.locator(".food")).toHaveCount(20);
});

test("recipe cooking deducts compatible quantities from inventory",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("button",{name:"Recipes",exact:true}).click();
  const recipe=page.locator(".recipe").filter({hasText:"Chicken fried rice"});
  await expect(recipe).toBeVisible();
  await recipe.getByRole("button",{name:"Cook and deduct ingredients"}).click();
  await expect(page.locator(".toast")).toContainText("Cooked");
  await page.getByRole("button",{name:"Kitchen"}).click();
  await expect(page.locator(".food").filter({hasText:"Chicken breast"})).toContainText("250 g");
});

test("marking food as used creates a restock suggestion",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("button",{name:"Kitchen"}).click();
  const milk=page.locator(".food").filter({hasText:"Milk"}).first();
  await milk.getByRole("button",{name:"Used"}).click();
  await page.getByRole("button",{name:"Shopping"}).click();
  await expect(page.locator(".shop").filter({hasText:"Milk"})).toBeVisible();
});

test("freezing and thawing a fridge item updates its storage location",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("button",{name:"Kitchen"}).click();
  const milk=page.locator(".food").filter({hasText:"Milk"}).first();
  await milk.getByRole("button",{name:"Move to freezer"}).click();
  await expect(milk).toContainText("Freezer");
  await milk.getByRole("button",{name:"Thaw in fridge"}).click();
  await expect(milk).toContainText("Fridge");
});

test("quick add splits a comma-separated list into inventory items",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("button",{name:"Shopping"}).click();
  await page.getByPlaceholder("Quick add: 2 eggs, milk, 500g chicken").fill("2 eggs, milk, 500g chicken");
  await page.getByRole("button",{name:"Add items"}).click();
  await page.getByRole("button",{name:"Kitchen"}).click();
  await expect(page.locator(".food-name b").filter({hasText:/^eggs$/})).toBeVisible();
  await expect(page.locator(".food-name b").filter({hasText:/^chicken$/})).toBeVisible();
});
