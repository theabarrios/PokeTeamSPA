<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Team extends Model
{
    protected $fillable = ['name'];

    /** @return BelongsTo<User, $this> */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /** @return BelongsToMany<Pokemon, $this> */
    public function pokemon()
    {
        return $this->belongsToMany(Pokemon::class, 'team_pokemon')->withTimestamps();
    }
}
