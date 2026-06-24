function Navbar({
  setPage,
  cartCount
}) {

  return (
    <nav className="navbar">

      <h2
        onClick={() =>
          setPage("home")
        }
      >
        AnimeVerse
      </h2>

      <div className="links">

        <button
          onClick={() =>
            setPage("home")
          }
        >
          Home
        </button>

        <button
          onClick={() =>
            setPage("products")
          }
        >
          Products
        </button>

        <button
          onClick={() =>
            setPage("cart")
          }
        >
          Cart ({cartCount})
        </button>

        <button
          onClick={() =>
            setPage("checkout")
          }
        >
          Checkout
        </button>

        <button
          onClick={() =>
            setPage("feedback")
          }
        >
          Feedback
        </button>

        <button
          onClick={() =>
            setPage("contact")
          }
        >
          Contact
        </button>

      </div>

    </nav>
  );
}

export default Navbar;