<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Pokemon extends Model
{
    protected $table = 'pokemon';

    protected $fillable = [
        'pokeapi_id', 'name', 'type_primary', 'type_secondary',
        'hp', 'attack', 'defense', 'special_attack', 'special_defense', 'speed',
    ];

    /** @return BelongsToMany<Team, $this> */
    public function teams()
    {
        return $this->belongsToMany(Team::class, 'team_pokemon')->withTimestamps();
    }
}
