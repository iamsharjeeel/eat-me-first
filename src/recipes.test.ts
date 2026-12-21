import {describe,it,expect} from "vitest";
import {recipes} from "./recipes";
describe("recipe catalogue",()=>{
  it("contains at least 25 recipes",()=>expect(recipes.length).toBeGreaterThanOrEqual(25));
  it("has unique recipe names",()=>expect(new Set(recipes.map(r=>r.name)).size).toBe(recipes.length));
  it("has positive prep times and non-empty methods",()=>recipes.forEach(r=>{expect(r.time).toBeGreaterThan(0);expect(r.ingredients.length).toBeGreaterThan(0);expect(r.steps.length).toBeGreaterThan(0)}));
  it("has valid positive ingredient quantities",()=>recipes.forEach(r=>r.ingredients.forEach(i=>{expect(i.name.trim()).not.toBe("");expect(i.qty).toBeGreaterThan(0);expect(i.unit.trim()).not.toBe("")})));
});