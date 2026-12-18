<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PokemonController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\TeamPokemonController;


Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';

Route::get('pokemon', [PokemonController::class, 'index'])->name('pokemon.index');

Route::middleware('auth')->group(function () {
    Route::resource('teams', TeamController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
    Route::post('teams/{team}/pokemon', [TeamPokemonController::class, 'store']);
    Route::delete('teams/{team}/pokemon/{pokemon}', [TeamPokemonController::class, 'destroy']);
});