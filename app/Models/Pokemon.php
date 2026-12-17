<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pokemon extends Model
{
    protected $table = 'pokemon';

    protected $fillable = [
        'pokeapi_id', 'name', 'type_primary', 'type_secondary',
        'hp', 'attack', 'defense', 'special_attack', 'special_defense', 'speed',
    ];

    public function teams()
    {
        return $this->belongsToMany(Team::class, 'team_pokemon')->withTimestamps();
    }
}
