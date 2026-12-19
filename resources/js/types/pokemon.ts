type Timestamps = {
    created_at: string;
    updated_at: string;
};

// pokemon table
export type Pokemon = Timestamps & {
    id: number;
    pokeapi_id: number;
    name: string;
    type_primary: string;
    type_secondary: string | null;
    hp: number;
    attack: number;
    defense: number;
    special_attack: number;
    special_defense: number;
    speed: number;
};

// teams table
export type Team = Timestamps & {
    id: number;
    user_id: number;
    name: string;
    pokemon?: Pokemon[];
};

// team_pokemon table 
export type TeamPokemon = Timestamps & {
    id: number;
    team_id: number;
    pokemon_id: number;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Paginated<T> = {
    data: T[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
};