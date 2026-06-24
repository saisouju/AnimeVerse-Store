function CategoryCard({
  anime,
  setSelectedAnime
}) {

  return (

    <div
      className=
      "anime-card"

      onClick={() =>
        setSelectedAnime(
          anime.name
        )
      }
    >

      <img
        src={anime.image}
        alt={anime.name}
      />

      <h3>
        {anime.name}
      </h3>

    </div>
  );
}

export default CategoryCard;