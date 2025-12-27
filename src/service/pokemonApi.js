function fetchPokemon(name) {
   console.log(name)
  return fetch(`https://pokeapi.co/api/v2/pokemon/${name}`).then((response) => {
    if (response.ok) {
      return response.json();
    }
    return Promise.reject(new Error("Інформація не знайдена"));
  });
}

const api = { fetchPokemon }

export default api