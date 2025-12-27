import PokemonDataView from "../PokemonDataView/PokemonDataView";
import pendingImage from "../../img/pendingImage.jpg";
import { ImSpinner } from "react-icons/im";

const PokemonView = ({ pokemonName }) => {
  const pokemon = {
    name: pokemonName,
    sprites: {
      other: {
        "official-artwork": {
          front_default: pendingImage,
        },
      },
    },
    stats: [],
  };
  return (
    <div>
      <div>
        <ImSpinner />
        Завантаження
      </div>
      <PokemonDataView pokemon={pokemon} />
    </div>
  );
};


export default PokemonView