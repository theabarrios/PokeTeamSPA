import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

const steps = [
    {
        title: 'Meet your partner',
        text: 'Start with the three classic starters, each with a different type and a different style.',
    },
    {
        title: 'Explore the Pokédex',
        text: 'Search and filter live data from the PokéAPI to scout the Pokémon you want.',
    },
    {
        title: 'Build your team',
        text: 'Create teams of up to six, rename them, rearrange their members and delete the ones you outgrow.',
    },
];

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

                {/* HOW IT WORKS */}
                <section aria-labelledby="journey-heading">
                    <header className="mb-8 text-center">
                        <h2 id="journey-heading" className="text-3xl font-bold">
                            How the journey works
                        </h2>
                        <p className="mt-2 text-muted-foreground">Three chapters, from first pick to finished team.</p>
                    </header>
                    <ol className="grid gap-4 md:grid-cols-3">
                        {steps.map((step, i) => (
                            <li key={step.title}>
                                <article className="flex h-full flex-col gap-2 rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                                    <p className="text-sm font-medium text-primary">Chapter {i + 1}</p>
                                    <h3 className="text-xl font-semibold">{step.title}</h3>
                                    <p className="text-muted-foreground">{step.text}</p>
                                </article>
                            </li>
                        ))}
                    </ol>
                </section>
            </main>

            <footer className="mx-auto max-w-5xl p-4 text-center text-sm text-muted-foreground md:p-8">
                <p>Pokémon data from the PokéAPI. Built for IT 110 with Laravel, React and Inertia.js.</p>
            </footer>
        </>
    );
}