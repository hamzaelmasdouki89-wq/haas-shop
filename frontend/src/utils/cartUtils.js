export const updateCart = (state) => {
  // items price
  state.itemsPrice = Number(
    state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );

  // shipping price
  state.shippingPrice = Number(state.itemsPrice > 100 ? 0 : 10);

  // tax price
  state.taxPrice = Number(state.itemsPrice * 0.15);

  // total price
  state.totalPrice =
    Number(state.itemsPrice) +
    Number(state.shippingPrice) +
    Number(state.taxPrice);

  localStorage.setItem("cart", JSON.stringify(state));
};
