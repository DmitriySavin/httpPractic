import { Component } from "react";
import api from "../../service/pokemonApi";
import  PendingView  from "../PandingView/PendingView";
import PokemonDataView  from "../PokemonDataView/PokemonDataView";
import { ErrorView } from "../ErrorView/ErrorView";


console.log(api)

const status = {
  IDLE: "idle",
  PENDING: "pending",
  RESOLVED: "resolved",
  REJECTED: "rejected",
};

export class PokemonInfo extends Component {
  state = {
    pokemon: null,
    error: null,
    status: status.IDLE,
  };

  componentDidUpdate(prevProps, prevState) {
    const prevName = prevProps.pokemonName;
    const nextName = this.props.pokemonName;

    if (prevName !== nextName) {
      this.setState({ status: status.PENDING });
      api
        .fetchPokemon(nextName)
        .then((pokemon) => this.setState({ pokemon, status: status.RESOLVED }))
        .catch((error) => this.setState({ error, status: status.REJECTED }));
    }
  }

  render() {
    const { pokemon, error, status } = this.state;
    const { pokemonName } = this.props;
console.log(pokemonName)
    if (status === "idle") {
      return <h2>Кого шукаємо?</h2>;
    }

    if (status === "pending") {
      return <PendingView pokemonName={pokemonName} />;
    }
    if (status === "resolved") {
      console.log(pokemon)
      return <PokemonDataView pokemon={pokemon} />;
    }
    if (status === "rejected") {
      return <ErrorView message={error.message} />;
    }
  }
}
