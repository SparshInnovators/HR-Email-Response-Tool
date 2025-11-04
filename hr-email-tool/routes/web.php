<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HRController;

Route::get('/', function () {
    return view('welcome');
});





Route::get('/', [HRController::class, 'showForm'])->name('hr.form');
Route::post('/preview-email', [HRController::class, 'previewEmail'])->name('hr.preview');
Route::post('/send-email', [HRController::class, 'sendEmail'])->name('hr.send');