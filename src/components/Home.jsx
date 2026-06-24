function Home({ setPage }) {
  return (
    <section className="hero">

      <div className="hero-overlay">

        <h1>AnimeVerse</h1>

        <p>
          Explore premium anime merchandise,
          figures, cosplay outfits, hoodies,
          posters and collectibles.
        </p>

        <button
          onClick={() =>
            setPage("products")
          }
        >
          Shop Now
        </button>

      </div>

    </section>
  );
}

export default Home;