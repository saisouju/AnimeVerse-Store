import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import ProductsContainer from "./components/ProductsContainer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Feedback from "./components/Feedback";
import OrderSummary from "./components/OrderSummary";

import ErrorBoundary from "./components/ErrorBoundary";

function App() {

  const [page, setPage] =
    useState("home");

  const [cart, setCart] =
    useState([]);

  const [selectedAnime,
    setSelectedAnime] =
    useState(null);

  const [selectedProduct,
    setSelectedProduct] =
    useState(null);

const [checkoutData,
  setCheckoutData] =
  useState(null);

const [orderPlaced,
  setOrderPlaced] =
  useState(false);

  useEffect(() => {

    const savedCart =
      localStorage.getItem(
        "animeCart"
      );

    if (savedCart) {
      setCart(
        JSON.parse(savedCart)
      );
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "animeCart",
      JSON.stringify(cart)
    );

  }, [cart]);

  const addToCart =
    (product) => {

      const exists =
        cart.find(
          (item) =>
            item.id === product.id
        );

      if (!exists) {
        setCart(
          [...cart, product]
        );
      }
    };

  const renderPage = () => {

    switch (page) {

      case "products":
        return (
          <ProductsContainer
            cart={cart}
            addToCart={addToCart}
            setSelectedProduct={
              setSelectedProduct
            }
          />
        );

      case "cart":
        return (
          <Cart
  cart={cart}
  setPage={setPage}
  checkoutData={
    checkoutData
  }
/>
        );

      case "checkout":
        return (
          <Checkout
  cart={cart}
  setPage={setPage}
  setCheckoutData={
    setCheckoutData
  }
/>
        );

      case "feedback":
        return (
          <Feedback />
        );

      case "contact":
        return (
          <Contact />
        );

      case "summary":
  return (
    <OrderSummary
      cart={cart}
      checkoutData={
        checkoutData
      }
    />
  );

      default:
        return (
          <Home
            setPage={setPage}
          />
        );
    }
  };

  return (
    <ErrorBoundary>

      <div className="app">

        <Navbar
  setPage={setPage}
  cartCount={cart.length}
/>

        {renderPage()}

        <Footer />

      </div>

    </ErrorBoundary>
  );
}

export default App;