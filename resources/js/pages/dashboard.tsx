import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Dashboard" />
            <main className="mx-auto flex max-w-4xl flex-col gap-6 p-4 md:p-8">
                {/* INTRODUCTION */}
                <header aria-labelledby="dashboard-heading">
                    <h1 id="dashboard-heading" className="mt-2 text-3xl font-bold md:text-4xl">
                        Welcome back, {auth.user.name}
                    </h1>
                    <p className="mt-3 max-w-2xl text-muted-foreground">
                        Before you build a team, it helps to know the world it will fight in. Read on: first the
                        world, then how battles work, and finally what a trainer is working toward.
                    </p>
                </header>

                {/* the world */}
                <section
                    aria-labelledby="world-heading"
                    className="flex flex-col gap-3 rounded-xl bg-card p-6 text-card-foreground shadow-sm"
                >
                    <h2 id="world-heading" className="text-xl font-semibold">
                        The world
                    </h2>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
                        <li>
                            Pokémon are creatures that live alongside humans. Trainers catch them, raise them, and
                            battle with them.
                        </li>
                        <li>
                            There are over 1,000 known species, each with one or two of 18 types (Fire, Water,
                            Grass, Electric, and so on).
                        </li>
                        <li>
                            The world is split into regions like Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola,
                            Galar, and Paldea, each with its own Pokémon, gyms, and champion.
                        </li>
                    </ul>
                </section>

                {/* TRANSITION */}
                <p className="px-4 text-center text-sm text-muted-foreground italic">
                    <span aria-hidden="true">↓ </span>
                    Knowing the world is only the start. Next, how its creatures actually fight.
                </p>

                {/* battling */}
                <section
                    aria-labelledby="battling-heading"
                    className="flex flex-col gap-3 rounded-xl bg-card p-6 text-card-foreground shadow-sm"
                >
                    <h2 id="battling-heading" className="text-xl font-semibold">
                        How battling works
                    </h2>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
                        <li>
                            Every Pokémon has six base stats: HP, Attack, Defense, Special Attack, Special Defense,
                            and Speed.
                        </li>
                        <li>
                            Types matter: Water beats Fire, Fire beats Grass, Grass beats Water, and so on. A good
                            team covers each other’s weaknesses.
                        </li>
                        <li>Trainers carry up to six Pokémon at a time. That’s why teams are capped at six.</li>
                    </ul>
                    <footer>
                        <Button asChild>
                            <Link href="/pokemon">Explore Pokédex</Link>
                        </Button>
                    </footer>
                </section>

                {/* TRANSITION */}
                <p className="px-4 text-center text-sm text-muted-foreground italic">
                    <span aria-hidden="true">↓ </span>
                    With the rules in mind, it is time to see what all of this is for.
                </p>

                {/* goal */}
                <section
                    aria-labelledby="goal-heading"
                    className="flex flex-col gap-3 rounded-xl bg-card p-6 text-card-foreground shadow-sm"
                >
                    <h2 id="goal-heading" className="text-xl font-semibold">
                        The trainer’s goal
                    </h2>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
                        <li>
                            Trainers challenge gym leaders to earn badges, then face the Elite Four and the
                            Champion at the Pokémon League.
                        </li>
                        <li>Choosing the right team for the challenge is half the battle.</li>
                    </ul>
                    <footer>
                        <Button asChild>
                            <Link href="/teams">Build your team</Link>
                        </Button>
                    </footer>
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