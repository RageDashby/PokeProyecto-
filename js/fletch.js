// URL base de la PokeAPI
const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2/pokemon";
let nextUrl = null;
let prevUrl = null;

// Cargar Pokemon al iniciar la pagina
document.addEventListener("DOMContentLoaded", function () {
    cargarPokemones();
});

// Funcion para cargar Pokemon
function cargarPokemones() {
    const url = nextUrl || POKEAPI_BASE_URL + "?limit=20";

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log("✅ Conexión exitosa!");

            //Actualizar URLs de paginacion
            nextUrl = data.next;
            prevUrl = data.previous;

            //Crear array de promesas para obtener detalles de cada Pokémon
            const pokemonPromises = data.results.map(pokemon =>
                fetch(pokemon.url)
                    .then(res => res.json())
            );
            
            //Esperar a que todas las promesas se resuelvan
            return Promise.all(pokemonPromises);
        })
        .then(pokemonesDetalles => {
            // Mostrar Pokémon en la interfaz
            mostrarPokemones(pokemonesDetalles);
        })
        .catch(error => {
            console.error("❌ Error:", error.message);
            document.getElementById("pokemon-container").innerHTML =
                `<div class="error">Error al cargar los Pokémon: ${error.message}</div>`;
        });
}

//Funcion para mostrar Pokemon en la interfaz
function mostrarPokemones(pokemones) {
    const container = document.getElementById("pokemon-container");
    container.innerHTML = "";

    pokemones.forEach(pokemon => {
        const pokemonCard = document.createElement("div");
        pokemonCard.classList.add("pokemon-card");

        // Obtener tipos del Pokémon
        const types = pokemon.types.map(typeInfo => typeInfo.type.name);

        pokemonCard.innerHTML = `
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" class="pokemon-image">
            <div class="pokemon-details">
                <h3 class="pokemon-name">${pokemon.name}</h3>
                <div class="pokemon-types">
                    ${types.map(type => `<span class="type-badge type-${type}">${type}</span>`).join('')}
                </div>
            </div>
        `;

        container.appendChild(pokemonCard);
    });
}

//Función para cargar más Pokemon (paginacion)
function cargarMasPokemon() {
    if (nextUrl) {
        cargarPokemones();
    }
}