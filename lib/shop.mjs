export function updateCart(cart, item, change) {
  const current = cart.find((entry) => entry.id === item.id);
  if (!current) return change > 0 ? [...cart, { ...item, quantity: change }] : cart;

  return cart.flatMap((entry) => {
    if (entry.id !== item.id) return [entry];
    const quantity = entry.quantity + change;
    return quantity > 0 ? [{ ...entry, quantity }] : [];
  });
}

export function totalCart(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}
