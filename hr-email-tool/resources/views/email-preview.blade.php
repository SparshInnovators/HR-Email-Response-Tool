<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview Email</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            background: #f4f4f4;
            padding: 20px;
        }

        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
        }

        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
        }

        .email-preview {
            background: #f9f9f9;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 5px;
            margin-bottom: 20px;
            white-space: pre-wrap;
            font-family: 'Arial', sans-serif;
            line-height: 1.8;
        }

        .btn-group {
            display: flex;
            gap: 10px;
        }

        .btn {
            padding: 12px 30px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            flex: 1;
            text-decoration: none;
            text-align: center;
            transition: background 0.3s;
        }

        .btn-send {
            background: #28a745;
            color: white;
        }

        .btn-send:hover {
            background: #218838;
        }

        .btn-back {
            background: #6c757d;
            color: white;
        }

        .btn-back:hover {
            background: #545b62;
        }

        .candidate-info {
            background: #e9ecef;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
        }

        .info-item {
            margin-bottom: 5px;
        }

        @media (max-width: 768px) {
            .container {
                padding: 20px;
                margin: 10px;
            }
            
            .btn-group {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Preview Email</h1>

        <div class="candidate-info">
            <div class="info-item"><strong>Candidate:</strong> {{ $candidate_name }}</div>
            <div class="info-item"><strong>Email:</strong> {{ $candidate_email }}</div>
            <div class="info-item"><strong>Position:</strong> {{ $position }}</div>
            <div class="info-item"><strong>Status:</strong> {{ ucfirst($status) }}</div>
        </div>

        <div class="email-preview">
@if($status === 'selected')
Dear {{ $candidate_name }},

We are pleased to inform you that you have been selected for the position of {{ $position }}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
@else
Dear {{ $candidate_name }},

Thank you for applying for the position of {{ $position }}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
@endif
        </div>

        <div class="btn-group">
            <a href="{{ route('hr.form') }}" class="btn btn-back">Back to Form</a>
            
            <form action="{{ route('hr.send') }}" method="POST" style="flex: 1;">
                @csrf
                <input type="hidden" name="candidate_name" value="{{ $candidate_name }}">
                <input type="hidden" name="candidate_email" value="{{ $candidate_email }}">
                <input type="hidden" name="position" value="{{ $position }}">
                <input type="hidden" name="status" value="{{ $status }}">
                <button type="submit" class="btn btn-send">Send Email</button>
            </form>
        </div>
    </div>
</body>
</html>