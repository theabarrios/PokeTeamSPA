<?php

namespace App\Http\Controllers;

use App\Models\Pokemon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PokemonController extends Controller
{
    public function index(Request $request): Response
    {
        $total = '(hp + attack + defense + special_attack + special_defense + speed)';

        $pokemon = Pokemon::query()
            ->when($request->search, fn ($q, $s) => $q->where('name', 'ilike', "%{$s}%"))
            ->when($request->type, fn ($q, $t) => $q->where(function ($q) use ($t) {
                $q->where('type_primary', $t)->orWhere('type_secondary', $t);
            }))
            ->orderBy('pokeapi_id')
            ->paginate(151)
            ->withQueryString();

        return Inertia::render('pokemon/index', [
            // Section 1: the three classic starters
            'partners' => Pokemon::whereIn('pokeapi_id', [1, 4, 7])->orderBy('pokeapi_id')->get(),
            // Section 3: strongest by total base stats
            'strongest' => Pokemon::orderByRaw("{$total} DESC")->limit(6)->get(),
            // Section 2: browse / filter / paginate
            'pokemon' => $pokemon,
            'types' => Pokemon::select('type_primary')->distinct()->orderBy('type_primary')->pluck('type_primary'),
            'filters' => $request->only('search', 'type'),
            // null for guests, the user's teams when logged in
            'teams' => $request->user()?->teams()->orderBy('name')->get(['id', 'name']),
        ]);
    }
}