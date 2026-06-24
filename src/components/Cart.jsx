function Cart({
  cart,
  setPage,
  checkoutData
}) {

  const total =
    cart.reduce(
      (sum, item) =>
        sum + item.price,
      0
    );

  const handleBuy =
    () => {

      if (!checkoutData) {

        setPage(
          "checkout"
        );

        return;
      }

      setPage(
        "summary"
      );
    };

  return (

    <section>

      <h2 className="page-title">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (

        <p className="empty-msg">
          Cart Empty
        </p>

      ) : (

        <>
          {cart.map(
            (item) => (

              <div
                key={item.id}
                className=
                "cart-item"
              >

                <h3>
                  {item.name}
                </h3>

                <h3>
                  ₹{item.price}
                </h3>

              </div>

            )
          )}

          <div
            className=
            "cart-total"
          >

            Total Amount:
            ₹{total}

          </div>

          <button
            onClick={
              handleBuy
            }
          >

            Buy Now

          </button>

        </>
      )}

    </section>
  );
}

export default Cart;