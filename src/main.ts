import "./style.css";
// Renderizado dinámico de Pokémon
import { AxiosAdapter } from "./bases/pokeapi/api/http.adapter";
import { PokemonService } from "./bases/pokeapi/service/pokemon.service";
import type { PokemonBasic } from "./bases/pokeapi/interfaces/pokemon-list.interface";

const http = new AxiosAdapter();
const pokemonService = new PokemonService(http);

const app = document.querySelector<HTMLDivElement>("#app")!;

async function loadPokemons() {

  const pokemons = await pokemonService.getPokemons();

  pokemons.forEach((pokemon: PokemonBasic, index: number) => {

    const card = document.createElement("div");

    card.innerHTML = `
      <h3>${pokemon.name}</h3>
      <button data-id="${index + 1}">Descubrir</button>
      <div id="detail-${index + 1}"></div>
    `;

    app.appendChild(card);
  });
}

loadPokemons();

app.addEventListener("click", async (event) => {

  const target = event.target as HTMLButtonElement;

  if (target.tagName === "BUTTON") {

    const id = Number(target.dataset.id);

    const detail = await pokemonService.getPokemonDetail(id);

    const container = document.querySelector(`#detail-${id}`)!;

    const { name, sprites } = detail;
    const { front_default } = sprites;

    container.innerHTML = `
      <img src="${front_default}" width="100"/>
      <p>${name}</p>
    `;
  }
});