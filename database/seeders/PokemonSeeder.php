<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class PokemonSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->call('pokemon:import', ['--limit' => 1025]);
    }
}