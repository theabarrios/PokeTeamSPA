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
        $pokemon = Pokemon::query()
            ->when($request->search, fn ($q, $s) => $q->where('name', 'ilike', "%{$s}%"))
            ->when($request->type, fn ($q, $t) => $q->where(function ($q) use ($t) {
                $q->where('type_primary', $t)->orWhere('type_secondary', $t);
            }))
            ->orderBy('pokeapi_id')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('pokemon/index', [
            'pokemon' => $pokemon,
            'types' => Pokemon::select('type_primary')->distinct()->orderBy('type_primary')->pluck('type_primary'),
            'filters' => $request->only('search', 'type'),
            'teams' => $request->user()?->teams()->orderBy('name')->get(['id', 'name']),
        ]);
    }
}