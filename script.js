let currentId = 1;
const MAX_POKEMON = 1301;

async function fetchPokemon(id) {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) throw new Error(`Failed to fecth Pokemon #${id}`);
    const data = await res.json();

    const pokemonName = capitalizeFirstLetter(data.name);
    const pokemonImage = data.sprites.front_default;
    const pokemonTypes = data.types
      .map((type) => capitalizeFirstLetter(type.type.name))
      .join(", ");

    document.getElementById("pokemon-name").textContent = pokemonName;
    document.getElementById("pokemon-image").src = pokemonImage;
    document.getElementById("pokemon-image").alt = `Image of ${pokemonName}`;
    document.getElementById("pokemon-id").textContent = `#${id}`;
    document.getElementById("pokemon-types").textContent = pokemonTypes;
    // alert(pokemonName);
    // alert(pokemonType);
    // console.log(data);
  } catch (err) {
    alert("Unable to fecth pokemon data");
    console.log(err);
  }
}

// Helper method to capitalize Pokemon names
function capitalizeFirstLetter(name) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

async function getRandomPokemon() {
  currentId = Math.floor(Math.random() * MAX_POKEMON) + 1;
  await fetchPokemon(currentId);
}

async function nextPokemon() {
  if (currentId >= MAX_POKEMON) {
    currentId = 1;
  } else {
    currentId += 1;
  }

  // currentId = currentId >= MAX_POKEMON ? 1 : currentId + 1;
  await fetchPokemon(currentId);
}

async function previousPokemon() {
  currentId = currentId <= 1 ? MAX_POKEMON : currentId - 1;
  await fetchPokemon(currentId);
}

// Load a random Pokémon when the page is loaded
window.onload = getRandomPokemon;
