import { Component } from "react";
import { ImSearch } from "react-icons/im";
import { toast } from "react-toastify";

export class SearchForm extends Component {
  state = {
    pokemonName: "",
  };

  handleNameChange = (e) => {
    this.setState({
      pokemonName: e.target.value.trim(),
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.state.pokemonName === "") {
      toast.error("Введіть Ім'я Покемона");
      return;
    }

    this.props.onSubmit(this.state.pokemonName);
    this.setState({
      pokemonName: "",
    });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          onChange={this.handleNameChange}
          value={this.state.pokemonName}
        />
        <button type="submit">
          <ImSearch />
          Search
        </button>
      </form>
    );
  }
}
