export const sizes = [
  { id: "S", scale: 0.82, extra: 0 },
  { id: "M", scale: 1, extra: 5000 },
  { id: "L", scale: 1.12, extra: 10000 },
];

export const toppingPrice = 5000;

export function makeRecipe(drink, size, sweetness, toppings) {
  return {
    id: [drink.id, size.id, sweetness, ...toppings.map(({ id }) => id)].join("/"),
    name: drink.name,
    note: [`Size ${size.id}`, `${sweetness}% đường`, ...toppings.map(({ name }) => name)].join(" · "),
    price: drink.price + size.extra + toppings.length * toppingPrice,
  };
}
