import { useState } from "react";

import CategoryCard from "./CategoryCard";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";

function ProductsContainer({
  cart,
  addToCart,
  setSelectedProduct
}) {

  const [selectedAnime,
    setSelectedAnime] =
    useState(null);

  const [search,
    setSearch] =
    useState("");

  const animeCategories = [

    {
      name: "Naruto",
      image:
        "https://i.pinimg.com/1200x/46/8b/ac/468baccda1af6b7abc94e6740708c5a5.jpg"
    },

    {
      name: "JJK",
      image:
        "https://i.pinimg.com/736x/d5/b0/ab/d5b0ab8425e24b14b3a1a127ef62948b.jpg"
    },

    {
      name: "Demon Slayer",
      image:
        "https://i.pinimg.com/1200x/58/46/1c/58461cfcb345c58df62063cd37ab52eb.jpg"
    },

    {
      name: "Attack On Titan",
      image:
        "https://i.pinimg.com/1200x/07/71/3f/07713f6c91ce629443eaf6724e074a80.jpg"
    },

    {
      name: "Bleach",
      image:
        "https://i.pinimg.com/736x/68/86/92/6886923f72ca2996ad67467a286154a3.jpg"
    },

    {
      name: "One Piece",
      image:
        "https://i.pinimg.com/736x/a6/a5/c6/a6a5c66a84aef739c02de5592f861077.jpg"
    },

    {
      name: "Tokyo Revengers",
      image:
        "https://i.pinimg.com/736x/1e/f2/15/1ef215bf199105572b7a2185c5ceb65b.jpg"
    },

    {
      name: "Horimiya",
      image:
        "https://i.pinimg.com/1200x/69/51/1f/69511fdcac6e399b8a0c2e0a23d47f70.jpg"
    }
  ];

  const products = [

    {
      id: 1,
      anime: "Naruto",
      name: "Naruto Figure",
      price: 1999,
      image:
        "https://i.pinimg.com/1200x/e9/ec/58/e9ec58b621c315193b409e3110cef10a.jpg"
    },

    {
      id: 2,
      anime: "Naruto",
      name: "Akatsuki Hoodie",
      price: 1499,
      image:
        "https://i.pinimg.com/736x/38/2b/b4/382bb47f89f29d4dd254199802ba25d4.jpg"
    },

    {
      id: 3,
      anime: "JJK",
      name: "Gojo Figure",
      price: 2199,
      image:
        "https://i.pinimg.com/736x/50/91/77/50917772a524c47d480e9aad72c59121.jpg"
    },

    {
      id: 4,
      anime: "JJK",
      name: "Sukuna Poster",
      price: 599,
      image:
        "https://i.pinimg.com/736x/c7/b5/9d/c7b59dfa281079c1b1685f6a020f54c0.jpg"
    },

    {
      id: 5,
      anime: "Demon Slayer",
      name: "Tanjiro Figure",
      price: 1899,
      image:
        "https://i.pinimg.com/1200x/41/ce/86/41ce869b78be94ab96a3941ba8f92a06.jpg"
    },

    {
      id: 6,
      anime: "Demon Slayer",
      name: "Nezuko Plushie",
      price: 999,
      image:
        "https://i.pinimg.com/736x/32/54/d6/3254d65360ffb29e2e318214dd3e06b9.jpg"
    },

    {
      id: 7,
      anime: "Attack On Titan",
      name: "Levi Figure",
      price: 2499,
      image:
        "https://i.pinimg.com/736x/15/a0/b2/15a0b2c2477aa7da039930861104bcfc.jpg"
    },

    {
      id: 8,
      anime: "Attack On Titan",
      name: "Scout Hoodie",
      price: 1599,
      image:
        "https://i.pinimg.com/1200x/24/ba/92/24ba9236c30c349df7adf8d2caf3f4e6.jpg"
    },

    {
      id: 9,
      anime: "Bleach",
      name: "Ichigo Figure",
      price: 2299,
      image:
        "https://picsum.photos/300?19"
    },

    {
      id: 10,
      anime: "Bleach",
      name: "Bankai Hoodie",
      price: 1399,
      image:
        "https://i.pinimg.com/736x/e2/ed/6b/e2ed6b25f441fd4158b0d7f1b1283f26.jpg"
    },

    {
      id: 11,
      anime: "One Piece",
      name: "Luffy Figure",
      price: 1999,
      image:
        "https://i.pinimg.com/736x/80/90/18/8090187c6696e5ee923cc56b6736475f.jpg"
    },

    {
      id: 12,
      anime: "One Piece",
      name: "Zoro Poster",
      price: 499,
      image:
        "https://i.pinimg.com/736x/ac/4a/42/ac4a42d3ca462602f159edb67f20fdec.jpg"
    },

    {
      id: 13,
      anime: "Tokyo Revengers",
      name: "mikey Figure",
      price: 1699,
      image:
        "https://i.pinimg.com/1200x/3f/67/2a/3f672a39b3988de64c1a3a57b1ae9fb5.jpg"
    },

    {
      id: 14,
      anime: "Tokyo Revengers",
      name: "Draken Hoodie",
      price: 1399,
      image:
        "https://i.pinimg.com/736x/4c/43/4d/4c434d8c2c19bce15acb3fa9c6decc69.jpg"
    },
    {
      id: 15,
      anime: "Horimiya",
      name: "Hori Figure",
      price: 1299,
      image:
        "https://i.pinimg.com/736x/0e/b4/c5/0eb4c5ade9d6e4284b7e4c6124500e3a.jpg"
    },
    {
      id: 16,
      anime: "Horimiya",
      name: "horimiya Poster",
      price: 550,
      image:
        "https://i.pinimg.com/1200x/96/2b/f1/962bf15dabf66c32dcb0323cf3e27289.jpg"
    },
    {
      id: 17,
      anime: "Naruto",
      name: "Kakashi Cosplay Outfit",
      price: 3499,
      image: "https://i.pinimg.com/736x/5e/60/f5/5e60f54d82ddfa7e05770120f0d0d38c.jpg"
    },

    {
      id: 18,
      anime: "Naruto",
      name: "Minato Cosplay Outfit",
      price: 3699,
      image: "https://i.pinimg.com/1200x/6d/9a/4a/6d9a4addced4e36a80733fece1abc749.jpg"
    },

    {
      id: 19,
      anime: "JJK",
      name: "Suguru Geto Cosplay Outfit",
      price: 3899,
      image: "https://i.pinimg.com/1200x/47/1c/6d/471c6d369ba2b51d0815a91e589475f5.jpg"
    },

    {
      id: 20,
      anime: "JJK",
      name: "Toji Fushiguro Cosplay Outfit",
      price: 3999,
      image: "https://i.pinimg.com/736x/45/a7/fc/45a7fcc2b9b7f9ed87e727459f2cd042.jpg"
    },

    {
      id: 21,
      anime: "One Piece",
      name: "Sanji Cosplay Outfit",
      price: 3599,
      image: "https://i.pinimg.com/1200x/86/36/06/863606e0b23667fae68b49a03484bcd4.jpg"
    },

    {
      id: 22,
      anime: "One Piece",
      name: "Zoro Cosplay Outfit",
      price: 3799,
      image: "https://i.pinimg.com/1200x/d7/2a/ae/d72aae98d81e3121989343e8e29a22bc.jpg"
    },

    {
      id: 23,
      anime: "Demon Slayer",
      name: "Muichiro Cosplay Outfit",
      price: 3399,
      image: "https://i.pinimg.com/1200x/d8/11/50/d81150905d792f3f68fa6a6101f87338.jpg"
    },

    {
      id: 24,
      anime: "Demon Slayer",
      name: "Giyu Cosplay Outfit",
      price: 3499,
      image: "https://i.pinimg.com/1200x/5f/a3/79/5fa379e491f1432a841c9594310a16f3.jpg"
    },

    {
      id: 25,
      anime: "Attack On Titan",
      name: "Levi Cosplay Outfit",
      price: 4299,
      image: "https://i.pinimg.com/736x/3b/32/3a/3b323ad516c6715c71a430391432a6ec.jpg"
    },

    {
      id: 26,
      anime: "Attack On Titan",
      name: "Mikasa Cosplay Outfit",
      price: 4199,
      image: "https://i.pinimg.com/736x/64/5b/b1/645bb10a011d71a24d4c0209d90506fc.jpg"
    },

    {
      id: 27,
      anime: "Tokyo Revengers",
      name: "Mikey Cosplay Outfit",
      price: 3299,
      image: "https://i.pinimg.com/736x/67/3b/04/673b041872d6ca68de817a063d704e3a.jpg"
    },

    {
      id: 28,
      anime: "Tokyo Revengers",
      name: "Draken Cosplay Outfit",
      price: 3399,
      image: "https://i.pinimg.com/736x/b8/9c/e2/b89ce27082685053ba81b2f628fb98fa.jpg"
    },
    {
      id: 29,
      anime: "demon Slayer",
      name: "Kyojiro Key Chain",
      price: 299,
      image: "https://i.pinimg.com/736x/a0/08/46/a00846699441fcd49ddb456c3010172f.jpg"
    }
  ];

  const filteredProducts =
    products.filter(
      (product) =>
        product.anime ===
        selectedAnime &&
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (

    <section>

      {!selectedAnime ? (

        <>
          <h2
            className=
            "page-title"
          >
            Anime Collections
          </h2>

          <div
            className=
            "anime-grid"
          >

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
            className=
            "back-btn"
            onClick={() =>
              setSelectedAnime(
                null
              )
            }
          >
            ← Back
          </button>

          <h2
            className=
            "page-title"
          >
            {selectedAnime}
          </h2>

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <div
            className=
            "product-grid"
          >

            {filteredProducts.map(
              (product) => (

                <ProductCard
                  key={
                    product.id
                  }
                  product={
                    product
                  }
                  cart={cart}
                  addToCart={
                    addToCart
                  }
                  setSelectedProduct={
                    setSelectedProduct
                  }
                />

              )
            )}

          </div>

        </>
      )}

    </section>
  );
}

export default ProductsContainer;