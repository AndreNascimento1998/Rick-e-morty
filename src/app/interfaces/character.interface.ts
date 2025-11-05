export interface Episodes {
  id: string;
  name: string;
  episode: string;
  __typename?: string;
}

export interface Character {
  episode: Episodes[];
  id: string;
  gender: string;
  image: string;
  name: string;
  species: string;
  status: string;
  type: string;
  location?: Location;
  origin?: Origin;
  __typename?: string;
}

export interface PaginationInfo {
  count: number;
  next: number | null;
  pages: number;
  prev: number | null;
  __typename?: string;
}

export interface CharactersResponse {
  characters: {
    info: PaginationInfo;
    results: Character[];
  };
}

export interface CharacterResponse {
  character: Character;
}

export interface Location {
  __typename?: string;
  name: string;
  type: string;
  dimension: string;
}

export interface Origin {
  __typename?: string;
  name: string;
  type: string;
  dimension: string;
}
