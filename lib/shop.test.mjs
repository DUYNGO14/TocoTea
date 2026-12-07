import assert from "node:assert/strict";
import test from "node:test";
import { updateCart, totalCart } from "./shop.mjs";

test("identical recipes combine while different toppings stay separate", () => {
  const item = { id: "matcha", name: "Matcha", price: 59000 };
  let cart = updateCart([], item, 1);
  cart = updateCart(cart, { ...item, id: "matcha-pearl" }, 1);
  cart = updateCart(cart, item, 1);
  assert.deepEqual(cart.map(({ quantity }) => quantity), [2, 1]);
});

test("removing the final serving removes its row and updates total", () => {
  const item = { id: "dau", name: "Dâu", price: 55000 };
  const cart = updateCart([], item, 2);
  assert.equal(totalCart(cart), 110000);
  assert.deepEqual(updateCart(cart, item, -2), []);
});
