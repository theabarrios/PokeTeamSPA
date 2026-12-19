import { Head, Link, router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useFlashMessages } from '@/hooks/use-flash-messages';
import type { Pokemon, Team } from '@/types';

type TeamWithPokemon = Team & { pokemon: Pokemon[] };

type Props = {
    team: TeamWithPokemon;
};

const MAX_TEAM_SIZE = 6;

const artwork = (pokeapiId: number) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeapiId}.png`;

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const totalStats = (p: Pokemon) =>
    p.hp + p.attack + p.defense + p.special_attack + p.special_defense + p.speed;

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

function MemberCard({ team, pokemon }: { team: Team; pokemon: Pokemon }) {
    const remove = () => {
        router.delete(`/teams/${team.id}/pokemon/${pokemon.id}`, { preserveScroll: true });
    };

    return (
        <article className="flex flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground shadow-sm">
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
                <h2 className="text-lg font-semibold">{capitalize(pokemon.name)}</h2>
                <ul aria-label="Types" className="mt-1 flex gap-1">
                    <li>
                        <Badge data-type={pokemon.type_primary}>{capitalize(pokemon.type_primary)}</Badge>
                    </li>
                    {pokemon.type_secondary && (
                        <li>
                            <Badge data-type={pokemon.type_secondary}>{capitalize(pokemon.type_secondary)}</Badge>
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
            <footer className="flex items-center justify-between gap-2">
                <p className="text-xs text-muted-foreground">Total: {totalStats(pokemon)}</p>
                <Button size="sm" variant="destructive" onClick={remove}>
                    Remove
                </Button>
            </footer>
        </article>
    );
}

export default function TeamShow({ team }: Props) {
    useFlashMessages();

    const slotsLeft = MAX_TEAM_SIZE - team.pokemon.length;
    const teamTotal = team.pokemon.reduce((sum, p) => sum + totalStats(p), 0);

    return (
        <>
            <Head title={team.name} />
            <main className="mx-auto flex max-w-6xl flex-col gap-8 p-4 md:p-8">
                <nav aria-label="Breadcrumb">
                    <Link href="/teams" className="text-sm text-muted-foreground hover:underline">
                        ← Back to My Teams
                    </Link>
                </nav>

                <header>
                    <h1 className="text-3xl font-bold">{team.name}</h1>
                    <p className="mt-1 text-muted-foreground">
                        {team.pokemon.length} / {MAX_TEAM_SIZE} Pokémon · Combined stats: {teamTotal}
                    </p>
                </header>

                <section aria-label="Team members">
                    {team.pokemon.length === 0 ? (
                        <p className="py-12 text-center text-muted-foreground">
                            This team is empty. Head to the Pokédex to recruit some Pokémon.
                        </p>
                    ) : (
                        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {team.pokemon.map((p) => (
                                <li key={p.id}>
                                    <MemberCard team={team} pokemon={p} />
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <footer>
                    {slotsLeft > 0 ? (
                        <Button asChild>
                            <Link href="/pokemon">
                                Add more Pokémon ({slotsLeft} {slotsLeft === 1 ? 'slot' : 'slots'} left)
                            </Link>
                        </Button>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            This team is full. Remove a Pokémon to make room for another.
                        </p>
                    )}
                </footer>
            </main>
        </>
    );
}