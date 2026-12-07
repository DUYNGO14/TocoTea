import assert from "node:assert/strict";
import test from "node:test";
import { makeRecipe, sizes } from "./recipe.mjs";

test("each cup size has a distinct cart identity, scale, and price", () => {
  const drink = { id: "cacao", name: "Cacao", price: 55000 };
  const topping = { id: "gold", name: "Thạch vàng" };
  const small = makeRecipe(drink, sizes[0], 50, [topping]);
  const large = makeRecipe(drink, sizes[2], 50, [topping]);
  assert.notEqual(small.id, large.id);
  assert.equal(large.price, 70000);
  assert.match(large.note, /Size L.*50%.*Thạch vàng/);
  assert.ok(sizes[0].scale < sizes[1].scale && sizes[1].scale < sizes[2].scale);
});
