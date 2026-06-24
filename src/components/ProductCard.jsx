function ProductCard({
  product,
  addToCart,
  cart
}) {

  const isAdded =
    cart.some(
      (item) =>
        item.id ===
        product.id
    );

  return (

    <div
      className="card"
    >

      <img
        src={product.image}
        alt={product.name}
      />

      <div
        className=
        "card-content"
      >

        <span
          className=
          "anime-tag"
        >
          {product.anime}
        </span>

        <h3>
          {product.name}
        </h3>

        <p
          className=
          "price"
        >
          ₹{product.price}
        </p>

        <button

          className={
            isAdded
            ? "added-btn"
            : ""
          }

          disabled={
            isAdded
          }

          onClick={() =>
            addToCart(
              product
            )
          }
        >

          {isAdded
            ? "✓ Added To Cart"
            : "Add To Cart"}

        </button>

      </div>

    </div>
  );
}

export default ProductCard;