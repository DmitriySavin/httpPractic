const PokemonDataView = ({   sprites, name, stats  }) => {
  console.log(sprites);
  console.log(name);
  console.log(stats);
  return (
    <div>
      <img
        src={sprites.other["official-artwork"].front_default}
        width="240"
        height="100"
        alt={name}
      />
      <h2>{name}</h2>
      <ul>
        {stats.map((el) => {
          <li key={el.stat.name}>
            {el.stat.name}: {el.base.stat}
          </li>;
        })}
      </ul>
    </div>
  );
};

export default PokemonDataView;
