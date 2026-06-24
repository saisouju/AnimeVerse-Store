function OrderSummary({
  cart,
  checkoutData
}) {

  const total =
    cart.reduce(
      (sum, item) =>
        sum + item.price,
      0
    );

  return (

    <section>

      <h2
        className=
        "page-title"
      >
        Order Summary
      </h2>

      <div
        className=
        "contact-box"
      >

        <h3>
          Customer Details
        </h3>

        <p>
          Name:
          {checkoutData.name}
        </p>

        <p>
          Email:
          {checkoutData.email}
        </p>

        <p>
          Address:
          {checkoutData.address}
        </p>

        <hr />

        <h3>
          Purchased Items
        </h3>

        {cart.map(
          (item) => (

            <p
              key={
                item.id
              }
            >
              {item.name}
              {" - ₹"}
              {item.price}
            </p>

          )
        )}

        <h2>

          Total:
          ₹{total}

        </h2>

        <h3
          style={{
            marginTop:
              "20px"
          }}
        >

          ✓ Order
          Placed
          Successfully

        </h3>

      </div>

    </section>
  );
}

export default OrderSummary;