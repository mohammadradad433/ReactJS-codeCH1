function Cart({ products }) {

  const total = products.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  return (
    <div>
      <h2>Total Price: {total}</h2>
    </div>
  );
}

export default Cart;