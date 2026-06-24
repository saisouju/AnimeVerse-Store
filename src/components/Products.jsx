import { useState } from "react";
import CategoryCard from "./CategoryCard";
import ProductCard from "./ProductCard";

function Products({ addToCart, cart }) {
  const [selectedAnime, setSelectedAnime] =
    useState(null);

  const animeCategories = [
    {
      name: "Naruto",
      image:
        "https://i.pinimg.com/1200x/46/8b/ac/468baccda1af6b7abc94e6740708c5a5.jpg"
    },
    {
      name: "JJK",
      image:
        "https://i.pinimg.com/1200x/56/e3/bd/56e3bd29c2ca846af718fbd512512ead.jpg"
    },
    {
      name: "Demon Slayer",
      image:
        "https://i.pinimg.com/736x/8c/40/4c/8c404c236ac042ad7fa5e9243fe5a246.jpg"
    },
    {
      name: "Attack On Titan",
      image:
        "https://i.pinimg.com/1200x/0c/25/be/0c25be614595a6066e18fc72fe1669ab.jpg"
    },
    {
      name: "Bleach",
      image:
        "https://i.pinimg.com/736x/68/86/92/6886923f72ca2996ad67467a286154a3.jpg"
    },
    {
      name: "One Piece",
      image:
        "https://i.pinimg.com/736x/73/98/15/73981585bbead4a3aa37b934b346fc92.jpg"
    },
    {
      name: "Tokyo Revengers",
      image:
        "https://i.pinimg.com/736x/1f/11/33/1f113360914cb600c5f0b3c7b9f22cb3.jpg"
    },
    {
      name: "Horimiya",
      image:
        "https://i.pinimg.com/1200x/69/51/1f/69511fdcac6e399b8a0c2e0a23d47f70.jpg"
    },
    {
      name: "Haikyuu",
      image:
        "https://i.pinimg.com/1200x/5a/8f/f4/5a8ff474023660890d9cc6a243c0ab4f.jpg"
    },
    {
      name: "Vanitas",
      image:
        "https://i.pinimg.com/736x/75/a7/0d/75a70d922d45244d9fddb9876fd1a71c.jpg"
    }
  ];

  const products = [

    // Naruto

    {
      id: 1,
      anime: "Naruto",
      name: "Naruto Figure",
      price: 1999,
      image: "https://i.pinimg.com/736x/2d/3d/0c/2d3d0cfadc09805480fa4683adf3b9fe.jpg"
    },
    {
      id: 2,
      anime: "Naruto",
      name: "Akatsuki Hoodie",
      price: 1499,
      image: "https://i.pinimg.com/1200x/0a/6b/f2/0a6bf2d7ddd007a1f29f99189df7b56c.jpg"
    },
    {
      id: 3,
      anime: "Naruto",
      name: "Itachi Poster",
      price: 499,
      image: "https://i.pinimg.com/736x/74/74/1a/74741a8e88cb3c7b55a66299b36f3b8f.jpg"
    },

    // JJK

    {
      id: 4,
      anime: "JJK",
      name: "Gojo Figure",
      price: 2299,
      image: "https://i.pinimg.com/736x/57/4a/4d/574a4da64064023829cc4b2e53d894d8.jpg"
    },
    {
      id: 5,
      anime: "JJK",
      name: "Sukuna Poster",
      price: 599,
      image: "https://i.pinimg.com/1200x/fe/a8/ed/fea8edff08cdce0144bde8dc276005d9.jpg"
    },
    {
      id: 6,
      anime: "JJK",
      name: "Yuji Hoodie",
      price: 1299,
      image: "https://i.pinimg.com/736x/dd/cc/4f/ddcc4fdff9936e52656514e3b774db53.jpg"
    },

    // Demon Slayer

    {
      id: 7,
      anime: "Demon Slayer",
      name: "Tanjiro Figure",
      price: 1999,
      image: "https://i.pinimg.com/736x/69/dc/da/69dcdaba56595110eacbe892255e8339.jpg"
    },
    {
      id: 8,
      anime: "Demon Slayer",
      name: "Nezuko Plushie",
      price: 999,
      image: "https://i.pinimg.com/1200x/bf/39/2a/bf392ae9a20d95080842ebe4f0082eb6.jpg"
    },
    {
      id: 9,
      anime: "Demon Slayer",
      name: "Hashira Poster",
      price: 599,
      image: "https://i.pinimg.com/1200x/8e/18/8a/8e188ab9a21bbaaa1f29762d4d5403a8.jpg"
    },

    // AOT

    {
      id: 10,
      anime: "Attack On Titan",
      name: "Levi Figure",
      price: 2399,
      image: "https://i.pinimg.com/736x/b7/b7/7e/b7b77ea86554adef3056d0e76464d2a0.jpg"
    },
    {
      id: 11,
      anime: "Attack On Titan",
      name: "Scout Regiment Hoodie",
      price: 1499,
      image: "https://i.pinimg.com/1200x/1d/c5/a1/1dc5a11c588d9a4043893f5f671b8e94.jpg"
    },
    {
      id: 12,
      anime: "Attack On Titan",
      name: "Mikasa Poster",
      price: 499,
      image: "https://i.pinimg.com/736x/90/2b/49/902b499829d03c6f7e518851ca14c45d.jpg"
    },

    // Bleach

    {
      id: 13,
      anime: "Bleach",
      name: "Ichigo Figure",
      price: 2199,
      image: "https://i.pinimg.com/1200x/ac/eb/68/aceb6881b6eb7f1795b4dbfd153167fb.jpg"
    },
    {
      id: 14,
      anime: "Bleach",
      name: "Bankai Hoodie",
      price: 1399,
      image: "https://i.pinimg.com/1200x/88/92/9f/88929f135746df4ca731865f08e6254b.jpg"
    },
    {
      id: 15,
      anime: "Bleach",
      name: "Soul Society Poster",
      price: 499,
      image: "https://i.pinimg.com/736x/da/e8/4f/dae84f94082b539c36963cd3e8566fbe.jpg"
    },

    // One Piece

    {
      id: 16,
      anime: "One Piece",
      name: "Luffy Figure",
      price: 1999,
      image: "https://i.pinimg.com/1200x/e2/c4/08/e2c408b0e73e4ed2cc285bbefcfde149.jpg"
    },
    {
      id: 17,
      anime: "One Piece",
      name: "Zoro Poster",
      price: 499,
      image: "https://i.pinimg.com/736x/ac/4a/42/ac4a42d3ca462602f159edb67f20fdec.jpg"
    },
    {
      id: 18,
      anime: "One Piece",
      name: "Straw Hat Hoodie",
      price: 1499,
      image: "https://i.pinimg.com/1200x/bb/ed/05/bbed05b014f4a649968382f6aade01e8.jpg"
    },

    // Tokyo Revengers

    {
      id: 19,
      anime: "Tokyo Revengers",
      name: "Mikey Figure",
      price: 1899,
      image: "https://i.pinimg.com/736x/9b/d2/1c/9bd21cd7436c36a0dd1c100f211f7e56.jpg"
    },
    {
      id: 20,
      anime: "Tokyo Revengers",
      name: "Draken Poster",
      price: 499,
      image: "https://i.pinimg.com/1200x/21/b7/55/21b755a9a540ad1e0a77570aa4b22fe6.jpg"
    },
    {
      id: 21,
      anime: "Tokyo Revengers",
      name: "Toman Hoodie",
      price: 1399,
      image: "https://i.pinimg.com/736x/f2/92/36/f29236c3fc350fbd1ffbe628f00bf064.jpg"
    },

    // Horimiya

    {
      id: 22,
      anime: "Horimiya",
      name: "Hori Poster",
      price: 399,
      image: "https://i.pinimg.com/736x/5c/3c/8c/5c3c8c770fa3b2c856d16ce54339751f.jpg"
    },
    {
      id: 23,
      anime: "Horimiya",
      name: "Miyamura Hoodie",
      price: 1199,
      image: "https://i.pinimg.com/736x/60/f5/c4/60f5c4d879e34ccaecfb6a46d0059cce.jpg"
    },
    {
      id: 24,
      anime: "Horimiya",
      name: "Couple Mug",
      price: 699,
      image: "https://picsum.photos/300?24"
    },

    // Haikyuu

    {
      id: 25,
      anime: "Haikyuu",
      name: "Hinata Figure",
      price: 1799,
      image: "https://i.pinimg.com/736x/a3/fb/11/a3fb112ba6eb1c47e1213e99c6840fd0.jpg"
    },
    {
      id: 26,
      anime: "Haikyuu",
      name: "Karasuno Jersey",
      price: 1599,
      image: "https://i.pinimg.com/736x/22/be/79/22be7987cbf87e3f3aa55739cffab4f4.jpg"
    },
    {
      id: 27,
      anime: "Haikyuu",
      name: "Kageyama Poster",
      price: 499,
      image: "https://i.pinimg.com/736x/81/f3/92/81f3928906a7fffa38523f0be3f4e284.jpg"
    },

    // Vanitas

    {
      id: 28,
      anime: "Vanitas",
      name: "Vanitas Figure",
      price: 2099,
      image: "https://i.pinimg.com/736x/d7/0c/e1/d70ce1ad3e33793fe6ec30b15e34674f.jpg"
    },
    {
      id: 29,
      anime: "Vanitas",
      name: "Noe Poster",
      price: 499,
      image: "https://i.pinimg.com/1200x/2e/f4/e2/2ef4e2b617f1c8f27163e05935a051b1.jpg"
    },
    {
      id: 30,
      anime: "Vanitas",
      name: "Book Of Vanitas Replica",
      price: 2499,
      image: "https://i.pinimg.com/736x/9f/7e/f3/9f7ef382b233f6f6848f30a0b5da2007.jpg"
    }
  ];

  const filteredProducts =
    products.filter(
      (product) =>
        product.anime === selectedAnime
    );

  return (
    <section>
      {!selectedAnime ? (
        <>
          <h2 className="page-title">
            Anime Collections
          </h2>

          <div className="anime-grid">
            {animeCategories.map(
              (anime) => (
                <CategoryCard
                  key={anime.name}
                  anime={anime}
                  setSelectedAnime={
                    setSelectedAnime
                  }
                />
              )
            )}
          </div>
        </>
      ) : (
        <>
          <button
            className="back-btn"
            onClick={() =>
              setSelectedAnime(null)
            }
          >
            ← Back To Categories
          </button>

          <h2 className="page-title">
            {selectedAnime} Merchandise
          </h2>

          <div className="product-grid">
            {filteredProducts.length >
            0 ? (
              filteredProducts.map(
                (product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                    cart={cart}
                  />
                )
              )
            ) : (
              <p>
                No products
                available.
              </p>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Products;