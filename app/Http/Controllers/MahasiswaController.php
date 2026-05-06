<?php

namespace App\Http\Controllers;

use App\Models\Mahasiswa;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MahasiswaController extends Controller
{
    public function index()
    {
        return Inertia::render('Mahasiswa/Index', [
            'mahasiswa' => Mahasiswa::all()
        ]);
    }

    public function store(Request $request)
    {
        Mahasiswa::create($request->all());

        return redirect('/mahasiswa');
    }

    public function destroy($id)
    {
        Mahasiswa::find($id)->delete();

        return redirect('/mahasiswa');
    }
}