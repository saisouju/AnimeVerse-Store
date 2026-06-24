import { useState } from "react";

function Checkout({
  setCheckoutData,
  setPage,
  cart
}) {

  const [name,
    setName] =
    useState("");

  const [email,
    setEmail] =
    useState("");

  const [address,
    setAddress] =
    useState("");

  const [message,
    setMessage] =
    useState("");

  const handleSubmit =
  (e) => {

    e.preventDefault();

    if (
      name.trim() === ""
    ) {
      setMessage(
        "Name Required"
      );
      return;
    }

    if (
      !email.includes("@")
    ) {
      setMessage(
        "Invalid Email"
      );
      return;
    }

    if (
      address.trim() === ""
    ) {
      setMessage(
        "Address Required"
      );
      return;
    }

    setCheckoutData({
      name,
      email,
      address
    });

    setPage(
      "summary"
    );
  };

  return (

    <section>

      <h2 className="page-title">
        Checkout
      </h2>

      <form
        className="form"
        onSubmit={
          handleSubmit
        }
      >

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) =>
            setAddress(
              e.target.value
            )
          }
        />
        <div className="cart-total">

  Total Amount:
  ₹{
    cart.reduce(
      (sum, item) =>
        sum + item.price,
      0
    )
  }

</div>

        <button
          type="submit"
        >
          Place Order
        </button>

        {message && (

          <p className="msg">
            {message}
          </p>

        )}

      </form>

    </section>
  );
}

export default Checkout;