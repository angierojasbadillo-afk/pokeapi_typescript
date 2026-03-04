import type{ HttpAdapter } from "../api/http.adapter";
import type { PokemonListResponse } from "../interfaces/pokemon-list.interface";
import type { PokemonDetail } from "../interfaces/pokemon-detail.interface";

export class PokemonService {

  private readonly http: HttpAdapter;

  constructor(http: HttpAdapter) {
    this.http = http;
  }


  async getPokemons() {

    const data = await this.http.get<PokemonListResponse>(
      "https://pokeapi.co/api/v2/pokemon?limit=6"
    );

    return data.results;
  }

  async getPokemonDetail(id: number) {

    const data = await this.http.get<PokemonDetail>(
      `https://pokeapi.co/api/v2/pokemon/${id}`
    );

    return data;
  }
}