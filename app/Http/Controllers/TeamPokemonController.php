<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TeamPokemonController extends Controller
{
    private const MAX_TEAM_SIZE = 6;

    public function store(Request $request, int $team)
    {
        $team = $request->user()->teams()->findOrFail($team);

        $data = $request->validate([
            'pokemon_id' => ['required', 'integer', 'exists:pokemon,id'],
        ]);

        if ($team->pokemon()->where('pokemon.id', $data['pokemon_id'])->exists()) {
            return back()->with('error', 'That Pokemon is already on this team.');
        }

        if ($team->pokemon()->count() >= self::MAX_TEAM_SIZE) {
            return back()->with('error', 'A team can have at most ' . self::MAX_TEAM_SIZE . ' Pokemon.');
        }

        $team->pokemon()->attach($data['pokemon_id']);

        return back()->with('success', 'Pokemon added to ' . $team->name . '.');
    }

    public function destroy(Request $request, int $team, int $pokemon)
    {
        $team = $request->user()->teams()->findOrFail($team);

        $team->pokemon()->detach($pokemon);

        return back()->with('success', 'Pokemon removed.');
    }
}