<?php

namespace App\Console\Commands;

use App\Services\PokeApiService;
use Illuminate\Console\Command;

class ImportPokemon extends Command
{
    protected $signature = 'pokemon:import {--limit=1025 : How many Pokemon to import}';

    protected $description = 'Import Pokemon from PokeAPI into the database';

    public function handle(PokeApiService $api): int
    {
        $limit = (int) $this->option('limit');
        $failed = [];

        $bar = $this->output->createProgressBar($limit);

        foreach (range(1, $limit) as $id) {
            if (!$api->import($id)) {
                $failed[] = $id;
            }
            $bar->advance();
        }

        $bar->finish();
        $this->newLine();
        $this->info('Imported ' . ($limit - count($failed)) . " of {$limit} Pokemon.");

        if ($failed) {
            $this->warn('Failed IDs: ' . implode(', ', $failed));
        }

        return self::SUCCESS;
    }
}