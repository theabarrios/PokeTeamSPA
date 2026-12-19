import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <header className="mx-auto flex max-w-5xl items-center justify-between p-4 md:p-8">
                <p className="text-lg font-bold">PokeTeam</p>
                <nav aria-label="Main">
                    <ul className="flex items-center gap-2">
                        <li>
                            <Button variant="ghost" asChild>
                                <Link href="/pokemon">Pokédex</Link>
                            </Button>
                        </li>
                        {auth.user ? (
                            <>
                                <li>
                                    <Button variant="ghost" asChild>
                                        <Link href="/teams">My Teams</Link>
                                    </Button>
                                </li>
                                <li>
                                    <Button variant="outline" asChild>
                                        <Link href="/dashboard">Dashboard</Link>
                                    </Button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <Button variant="ghost" asChild>
                                        <Link href="/login">Log in</Link>
                                    </Button>
                                </li>
                                <li>
                                    <Button variant="outline" asChild>
                                        <Link href="/register">Register</Link>
                                    </Button>
                                </li>
                            </>
                        )}
                    </ul>
                </nav>
            </header>

            <main className="mx-auto flex max-w-5xl flex-col gap-24 p-4 md:p-8">
                {/* INTRODUCTION */}
                <section aria-labelledby="intro-heading" className="py-12 text-center md:py-24">
                    <p className="text-sm font-medium tracking-widest text-primary uppercase">
                        Every trainer starts somewhere
                    </p>
                    <h1 id="intro-heading" className="mt-3 text-5xl font-extrabold md:text-7xl">
                        Build your dream team
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                        Follow a trainer&apos;s journey from the first partner to the strongest Pokémon of all,
                        and assemble teams of your own along the way.
                    </p>
                    <p className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button size="lg" asChild>
                            <Link href="/pokemon">Start exploring</Link>
                        </Button>
                        {!auth.user && (
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/register">Create an account</Link>
                            </Button>
                        )}
                    </p>
                </section>
            </main>

            <footer className="mx-auto max-w-5xl p-4 text-center text-sm text-muted-foreground md:p-8">
                <p>Pokémon data from the PokéAPI. Built for IT 110 with Laravel, React and Inertia.js.</p>
            </footer>
        </>
    );
}