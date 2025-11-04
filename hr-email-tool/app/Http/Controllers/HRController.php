<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\HRResponseMail;

class HRController extends Controller
{
    public function showForm()
    {
        return view('hr-form');
    }

    public function previewEmail(Request $request)
    {
        $request->validate([
            'candidate_name' => 'required|string|max:255',
            'candidate_email' => 'required|email',
            'position' => 'required|string|max:255',
            'status' => 'required|in:selected,rejected'
        ]);

        $data = [
            'candidate_name' => $request->candidate_name,
            'candidate_email' => $request->candidate_email,
            'position' => $request->position,
            'status' => $request->status
        ];

        return view('email-preview', $data);
    }

    public function sendEmail(Request $request)
    {
        $request->validate([
            'candidate_name' => 'required|string|max:255',
            'candidate_email' => 'required|email',
            'position' => 'required|string|max:255',
            'status' => 'required|in:selected,rejected'
        ]);

        try {
            Mail::to($request->candidate_email)
                ->send(new HRResponseMail(
                    $request->candidate_name,
                    $request->position,
                    $request->status
                ));

            return redirect('/')->with('success', 'Email sent successfully!');
        } catch (\Exception $e) {
            return redirect('/')->with('error', 'Failed to send email: ' . $e->getMessage());
        }
    }
}