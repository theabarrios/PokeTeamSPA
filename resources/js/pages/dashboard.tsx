import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Dashboard" />
            <main className="mx-auto flex max-w-4xl flex-col gap-8 p-4 md:p-8">
                <header>
                    <h1 className="text-3xl font-bold">Welcome back, {auth.user.name}</h1>
                    <p className="mt-1 text-muted-foreground">Ready to build your next team?</p>
                </header>

                <section aria-label="Quick links">
                    <ul className="grid gap-4 sm:grid-cols-2">
                        <li>
                            <article className="flex h-full flex-col gap-3 rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                                <h2 className="text-xl font-semibold">Pokédex</h2>
                                <p className="text-muted-foreground">
                                    Browse the story, search by name or type, and find your next recruit.
                                </p>
                                <footer>
                                    <Button asChild>
                                        <Link href="/pokemon">Open the Pokédex</Link>
                                    </Button>
                                </footer>
                            </article>
                        </li>
                        <li>
                            <article className="flex h-full flex-col gap-3 rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                                <h2 className="text-xl font-semibold">My Teams</h2>
                                <p className="text-muted-foreground">
                                    Create, rename and manage your teams of up to six Pokémon.
                                </p>
                                <footer>
                                    <Button asChild>
                                        <Link href="/teams">Manage teams</Link>
                                    </Button>
                                </footer>
                            </article>
                        </li>
                    </ul>
                </section>
            </main>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};