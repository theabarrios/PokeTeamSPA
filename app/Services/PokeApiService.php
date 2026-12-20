<?php

namespace App\Services;

use App\Models\Pokemon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class PokeApiService
{
    public function fetchPokemon(int $id): ?array
    {
        return Cache::remember("pokeapi:pokemon:{$id}", now()->addDays(7), function () use ($id) {
            try {
                $response = Http::timeout(5)
                    ->retry(2, 300)
                    ->get("https://pokeapi.co/api/v2/pokemon/{$id}");

                if (!$response->successful()) {
                    return null;
                }

                $data = $response->json();

                return [
                    'id' => $data['id'],
                    'name' => $data['name'],
                    'stats' => $data['stats'],
                    'types' => $data['types'],
                ];
            } catch (\Throwable $e) {
                report($e);

                return null;
            }
        });
    }

    public function import(int $id): ?Pokemon
    {
        $data = $this->fetchPokemon($id);

        if (!$data) {
            return Pokemon::where('pokeapi_id', $id)->first();
        }

        $stats = collect($data['stats'])
            ->mapWithKeys(fn ($s) => [$s['stat']['name'] => $s['base_stat']]);

        $types = collect($data['types'])
            ->sortBy('slot')
            ->pluck('type.name')
            ->values();

        return Pokemon::updateOrCreate(
            ['pokeapi_id' => $data['id']],
            [
                'name' => $data['name'],
                'type_primary' => $types[0],
                'type_secondary' => $types[1] ?? null,
                'hp' => $stats['hp'],
                'attack' => $stats['attack'],
                'defense' => $stats['defense'],
                'special_attack' => $stats['special-attack'],
                'special_defense' => $stats['special-defense'],
                'speed' => $stats['speed'],
            ]
        );
    }
}
