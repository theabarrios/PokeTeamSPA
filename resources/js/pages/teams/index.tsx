import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useFlashMessages } from '@/hooks/use-flash-messages';
import type { Pokemon, Team } from '@/types';

type TeamWithPokemon = Team & { pokemon: Pokemon[] };

type Props = {
    teams: TeamWithPokemon[];
};

const MAX_TEAM_SIZE = 6;

const artwork = (pokeapiId: number) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeapiId}.png`;

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function CreateTeamForm() {
    const form = useForm({ name: '' });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/teams', {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <label htmlFor="new-team-name" className="sr-only">
                Team name
            </label>
            <section className="flex-1 sm:max-w-xs">
                <Input
                    id="new-team-name"
                    value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)}
                    placeholder="New team name…"
                    maxLength={50}
                    required
                />
                <InputError message={form.errors.name} className="mt-1" />
            </section>
            <Button type="submit" disabled={form.processing}>
                Create team
            </Button>
        </form>
    );
}

function RenameTeamForm({ team, onDone }: { team: Team; onDone: () => void }) {
    const form = useForm({ name: team.name });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.patch(`/teams/${team.id}`, {
            preserveScroll: true,
            onSuccess: onDone,
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-wrap items-start gap-2">
            <label htmlFor={`rename-${team.id}`} className="sr-only">
                Rename team
            </label>
            <section className="min-w-0 flex-1">
                <Input
                    id={`rename-${team.id}`}
                    value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)}
                    maxLength={50}
                    required
                    autoFocus
                />
                <InputError message={form.errors.name} className="mt-1" />
            </section>
            <Button type="submit" size="sm" disabled={form.processing}>
                Save
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={onDone}>
                Cancel
            </Button>
        </form>
    );
}

function DeleteTeamButton({ team }: { team: Team }) {
    const [open, setOpen] = useState(false);

    const confirmDelete = () => {
        router.delete(`/teams/${team.id}`, {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="destructive">
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Delete &quot;{team.name}&quot;?</DialogTitle>
                <DialogDescription>
                    This removes the team and its Pokémon list. This can&apos;t be undone.
                </DialogDescription>
                <DialogFooter className="gap-2">
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button variant="destructive" onClick={confirmDelete}>
                        Delete team
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


function TeamCard({ team }: { team: TeamWithPokemon }) {
    const [renaming, setRenaming] = useState(false);

    return (
        <article className="flex flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-sm">
            <header className="flex flex-wrap items-start justify-between gap-2">
                {renaming ? (
                    <RenameTeamForm team={team} onDone={() => setRenaming(false)} />
                ) : (
                    <>
                        <section>
                            <h2 className="text-xl font-semibold">
                                <Link href={`/teams/${team.id}`} className="hover:underline">
                                    {team.name}
                                </Link>
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                {team.pokemon.length} / {MAX_TEAM_SIZE} Pokémon
                            </p>
                        </section>
                        <menu className="flex gap-2">
                            <li>
                                <Button size="sm" variant="outline" onClick={() => setRenaming(true)}>
                                    Rename
                                </Button>
                            </li>
                            <li>
                                <DeleteTeamButton team={team} />
                            </li>
                        </menu>
                    </>
                )}
            </header>

            {team.pokemon.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                    No Pokémon yet.{' '}
                    <Link href="/pokemon" className="underline">
                        Browse the Pokédex
                    </Link>{' '}
                    to add some.
                </p>
            ) : (
                <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {team.pokemon.map((p) => (
                        <li key={p.id}>
                            <figure className="flex flex-col items-center rounded-lg bg-muted/50 p-1">
                                <img
                                    src={artwork(p.pokeapi_id)}
                                    alt={capitalize(p.name)}
                                    loading="lazy"
                                    width={64}
                                    height={64}
                                    className="h-16 w-16 object-contain"
                                />
                                <figcaption className="text-xs">{capitalize(p.name)}</figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>
            )}

            <footer>
                <Button size="sm" variant="secondary" asChild>
                    <Link href={`/teams/${team.id}`}>Manage team</Link>
                </Button>
            </footer>
        </article>
    );
}

export default function TeamsIndex({ teams }: Props) {
    useFlashMessages();

    return (
        <>
            <Head title="My Teams" />
            <main className="mx-auto flex max-w-4xl flex-col gap-8 p-4 md:p-8">
                <header>
                    <h1 className="text-3xl font-bold">My Teams</h1>
                    <p className="mt-1 text-muted-foreground">
                        Create teams of up to {MAX_TEAM_SIZE} Pokémon, then add members from the{' '}
                        <Link href="/pokemon" className="underline">
                            Pokédex
                        </Link>
                        .
                    </p>
                </header>

                <section aria-label="Create a team">
                    <CreateTeamForm />
                </section>

                <section aria-label="Your teams">
                    {teams.length === 0 ? (
                        <p className="py-12 text-center text-muted-foreground">
                            You don&apos;t have any teams yet. Create your first one above.
                        </p>
                    ) : (
                        <ul className="flex flex-col gap-4">
                            {teams.map((team) => (
                                <li key={team.id}>
                                    <TeamCard team={team} />
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </main>
        </>
    );
}