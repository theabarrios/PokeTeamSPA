import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Paginated, Pokemon, Team } from '@/types';

type TeamOption = Pick<Team, 'id' | 'name'>;

type Props = {
    pokemon: Paginated<Pokemon>;
    types: string[];
    filters: { search?: string; type?: string };
    teams: TeamOption[] | null; 
};

type FlashProps = { flash?: { success?: string | null; error?: string | null } };

const typeColors: Record<string, string> = {
    normal: 'bg-stone-400',
    fire: 'bg-orange-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-400 text-black',
    grass: 'bg-green-500',
    ice: 'bg-cyan-300 text-black',
    fighting: 'bg-red-700',
    poison: 'bg-purple-500',
    ground: 'bg-amber-600',
    flying: 'bg-indigo-300 text-black',
    psychic: 'bg-pink-500',
    bug: 'bg-lime-500 text-black',
    rock: 'bg-yellow-700',
    ghost: 'bg-violet-700',
    dragon: 'bg-indigo-600',
    dark: 'bg-neutral-700',
    steel: 'bg-slate-400 text-black',
    fairy: 'bg-pink-300 text-black',
};

const artwork = (pokeapiId: number) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeapiId}.png`;

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function TypeBadge({ type }: { type: string }) {
    return (
        <Badge data-type={type} className={`border-transparent text-white ${typeColors[type] ?? 'bg-gray-500'}`}>
            {capitalize(type)}
        </Badge>
    );
}

function StatBar({ label, value }: { label: string; value: number }) {
    return (
        <li>
            <label className="flex items-center gap-2 text-xs">
                <span className="w-10 text-muted-foreground">{label}</span>
                <meter min={0} max={160} value={value} className="h-2 flex-1" />
                <span className="w-7 text-right tabular-nums">{value}</span>
            </label>
        </li>
    );
}

function AddToTeam({ pokemonId, teams }: { pokemonId: number; teams: TeamOption[] | null }) {
    const [teamId, setTeamId] = useState('');

    if (teams === null) {
        return (
            <p className="text-xs text-muted-foreground">
                <Link href="/login" className="underline">
                    Log in
                </Link>{' '}
                to add this Pokémon to a team.
            </p>
        );
    }

    if (teams.length === 0) {
        return (
            <p className="text-xs text-muted-foreground">
                <Link href="/teams" className="underline">
                    Create a team
                </Link>{' '}
                first.
            </p>
        );
    }

    const add = () => {
        if (!teamId) {
            toast.error('Choose a team first.');
            return;
        }
        router.post(`/teams/${teamId}/pokemon`, { pokemon_id: pokemonId }, { preserveScroll: true });
    };

    return (
        <section className="flex gap-2">
            <select
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                aria-label="Choose a team"
                className="h-8 min-w-0 flex-1 rounded-md border bg-background px-2 text-xs"
            >
                <option value="">Choose team…</option>
                {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                        {t.name}
                    </option>
                ))}
            </select>
            <Button size="sm" onClick={add}>
                Add
            </Button>
        </section>
    );
}

function PokemonCard({ pokemon, teams }: { pokemon: Pokemon; teams: TeamOption[] | null }) {
    return (
        <article className="flex flex-col gap-3 overflow-hidden rounded-xl border bg-card p-4 text-card-foreground shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <figure className="flex justify-center rounded-lg bg-muted/50 py-2">
                <img
                    src={artwork(pokemon.pokeapi_id)}
                    alt={capitalize(pokemon.name)}
                    loading="lazy"
                    width={128}
                    height={128}
                    className="h-32 w-32 object-contain"
                    onError={(e) => {
                        e.currentTarget.style.visibility = 'hidden';
                    }}
                />
            </figure>
            <header>
                <p className="text-xs text-muted-foreground">
                    #{String(pokemon.pokeapi_id).padStart(3, '0')}
                </p>
                <h3 className="text-lg font-semibold">{capitalize(pokemon.name)}</h3>
                <ul aria-label="Types" className="mt-1 flex gap-1">
                    <li>
                        <TypeBadge type={pokemon.type_primary} />
                    </li>
                    {pokemon.type_secondary && (
                        <li>
                            <TypeBadge type={pokemon.type_secondary} />
                        </li>
                    )}
                </ul>
            </header>
            <ul aria-label="Base stats" className="space-y-1">
                <StatBar label="HP" value={pokemon.hp} />
                <StatBar label="ATK" value={pokemon.attack} />
                <StatBar label="DEF" value={pokemon.defense} />
                <StatBar label="SpA" value={pokemon.special_attack} />
                <StatBar label="SpD" value={pokemon.special_defense} />
                <StatBar label="SPD" value={pokemon.speed} />
            </ul>
            <footer>
                <AddToTeam pokemonId={pokemon.id} teams={teams} />
            </footer>
        </article>
    );
}

export default function PokemonIndex({ pokemon, types, filters, teams }: Props) {
    const { flash } = usePage<FlashProps>().props;
    const [search, setSearch] = useState(filters.search ?? '');
    const [type, setType] = useState(filters.type ?? '');
    const firstRender = useRef(true);

    // Show the success / error messages sent by the controllers.
    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash?.success, flash?.error]);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }
        const timer = setTimeout(() => {
            router.get(
                '/pokemon',
                { search: search || undefined, type: type || undefined },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        }, 350);
        return () => clearTimeout(timer);
    }, [search, type]);

    const prevUrl = pokemon.links[0]?.url;
    const nextUrl = pokemon.links[pokemon.links.length - 1]?.url;

    return (
        <>
            <Head title="Pokédex" />
            <main className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-8">
                <header>
                    <h1 className="text-4xl font-extrabold">Pokédex</h1>
                    <p className="mt-1 text-muted-foreground">
                        {pokemon.total} Pokémon. Search by name or filter by type, then add your picks to a team.
                    </p>
                </header>

                <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="pokemon-search" className="sr-only">
                        Search Pokémon by name
                    </label>
                    <Input
                        id="pokemon-search"
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name…"
                        className="sm:max-w-xs"
                    />
                    <label htmlFor="pokemon-type" className="sr-only">
                        Filter by type
                    </label>
                    <select
                        id="pokemon-type"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="h-9 rounded-md border bg-background px-3 text-sm"
                    >
                        <option value="">All types</option>
                        {types.map((t) => (
                            <option key={t} value={t}>
                                {capitalize(t)}
                            </option>
                        ))}
                    </select>
                </form>

                <section aria-label="Pokémon list">
                    {pokemon.data.length === 0 ? (
                        <p className="py-12 text-center text-muted-foreground">No Pokémon match your search.</p>
                    ) : (
                        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {pokemon.data.map((p) => (
                                <li key={p.id}>
                                    <PokemonCard pokemon={p} teams={teams} />
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {pokemon.last_page > 1 && (
                    <nav aria-label="Pokédex pages" className="flex items-center justify-center gap-4">
                        <Button variant="outline" disabled={!prevUrl} asChild={!!prevUrl}>
                            {prevUrl ? (
                                <Link href={prevUrl} preserveScroll preserveState>
                                    Previous
                                </Link>
                            ) : (
                                <span>Previous</span>
                            )}
                        </Button>
                        <p aria-live="polite" className="text-sm text-muted-foreground">
                            Page {pokemon.current_page} of {pokemon.last_page}
                        </p>
                        <Button variant="outline" disabled={!nextUrl} asChild={!!nextUrl}>
                            {nextUrl ? (
                                <Link href={nextUrl} preserveScroll preserveState>
                                    Next
                                </Link>
                            ) : (
                                <span>Next</span>
                            )}
                        </Button>
                    </nav>
                )}
            </main>
        </>
    );
}