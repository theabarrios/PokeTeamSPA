<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TeamController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('teams/index', [
            'teams' => $request->user()->teams()->with('pokemon')->latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => [
                'required', 'string', 'max:50',
                Rule::unique('teams')->where('user_id', $request->user()->id),
            ],
        ]);

        $request->user()->teams()->create($data);

        return back()->with('success', 'Team created.');
    }

    public function show(Request $request, int $team): Response
    {
        $team = $request->user()->teams()->with('pokemon')->findOrFail($team);

        return Inertia::render('teams/show', ['team' => $team]);
    }

    public function update(Request $request, int $team)
    {
        $team = $request->user()->teams()->findOrFail($team);

        $data = $request->validate([
            'name' => [
                'required', 'string', 'max:50',
                Rule::unique('teams')->where('user_id', $request->user()->id)->ignore($team->id),
            ],
        ]);

        $team->update($data);

        return back()->with('success', 'Team renamed.');
    }

    public function destroy(Request $request, int $team)
    {
        $request->user()->teams()->findOrFail($team)->delete();

        return redirect('/teams')->with('success', 'Team deleted.');
    }
}