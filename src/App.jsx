import { Component } from "react";
import "./App.css";
import { SearchForm } from "./Components/SearchForm/SearchForm";
import { PokemonInfo } from "./Components/PokemonInfo/PokemonInfo";
 

import { ToastContainer } from 'react-toastify';

class App extends Component {
  state = {
    pokemonName: "",
  };

  handleFormSubmit = (pokemonName) => {
    this.setState({
      pokemonName: pokemonName,
    });
  };
  render() {
    return (
      <div style={{ margin: "0 auto", padding: "20px", width: 1000 }}>
        <SearchForm onSubmit={this.handleFormSubmit} />
        <PokemonInfo pokemonName={ this.state.pokemonName} />
        <ToastContainer autoClose={ 2000} /> 
      </div>
    );
  }
}

export default App;
