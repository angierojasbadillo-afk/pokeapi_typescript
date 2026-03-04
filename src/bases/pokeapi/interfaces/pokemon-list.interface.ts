// lista los pokémon

export interface PokemonListResponse {
  count: number; 
  results: PokemonBasic[]; 
}

export interface PokemonBasic {
  name: string; 
  url: string;  
}