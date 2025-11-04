<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HR Email Response Tool</title>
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
            max-width: 600px;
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

        .form-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
            color: #555;
        }

        input[type="text"],
        input[type="email"] {
            width: 100%;
            padding: 12px;
            border: 2px solid #ddd;
            border-radius: 5px;
            font-size: 16px;
            transition: border-color 0.3s;
        }

        input[type="text"]:focus,
        input[type="email"]:focus {
            border-color: #007bff;
            outline: none;
        }

        .radio-group {
            display: flex;
            gap: 20px;
            margin-top: 10px;
        }

        .radio-option {
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .radio-option input {
            margin-right: 5px;
        }

        .btn {
            background: #007bff;
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            width: 100%;
            transition: background 0.3s;
        }

        .btn:hover {
            background: #0056b3;
        }

        .alert {
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
        }

        .alert-success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .alert-error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }

        .error {
            color: #dc3545;
            font-size: 14px;
            margin-top: 5px;
        }

        @media (max-width: 768px) {
            .container {
                padding: 20px;
                margin: 10px;
            }
            
            .radio-group {
                flex-direction: column;
                gap: 10px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>HR Candidate Email Response Tool</h1>

        @if(session('success'))
            <div class="alert alert-success">
                {{ session('success') }}
            </div>
        @endif

        @if(session('error'))
            <div class="alert alert-error">
                {{ session('error') }}
            </div>
        @endif

        <form id="hrForm" action="{{ route('hr.preview') }}" method="POST">
            @csrf
            
            <div class="form-group">
                <label for="candidate_name">Candidate Name *</label>
                <input type="text" id="candidate_name" name="candidate_name" value="{{ old('candidate_name') }}" required>
                @error('candidate_name')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            <div class="form-group">
                <label for="candidate_email">Candidate Email *</label>
                <input type="email" id="candidate_email" name="candidate_email" value="{{ old('candidate_email') }}" required>
                @error('candidate_email')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            <div class="form-group">
                <label for="position">Position Applied *</label>
                <input type="text" id="position" name="position" value="{{ old('position') }}" required>
                @error('position')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            <div class="form-group">
                <label>Status *</label>
                <div class="radio-group">
                    <div class="radio-option">
                        <input type="radio" id="selected" name="status" value="selected" {{ old('status') == 'selected' ? 'checked' : '' }} required>
                        <label for="selected">Selected</label>
                    </div>
                    <div class="radio-option">
                        <input type="radio" id="rejected" name="status" value="rejected" {{ old('status') == 'rejected' ? 'checked' : '' }} required>
                        <label for="rejected">Rejected</label>
                    </div>
                </div>
                @error('status')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            <button type="submit" class="btn">Preview Email</button>
        </form>
    </div>

    <script>
        document.getElementById('hrForm').addEventListener('submit', function(e) {
            const inputs = this.querySelectorAll('input[required]');
            let valid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    valid = false;
                    if (!input.nextElementSibling?.classList.contains('error')) {
                        const error = document.createElement('div');
                        error.className = 'error';
                        error.textContent = 'This field is required';
                        input.parentNode.appendChild(error);
                    }
                } else {
                    const error = input.parentNode.querySelector('.error');
                    if (error) error.remove();
                }
            });

            if (!valid) {
                e.preventDefault();
            }
        });
    </script>
</body>
</html>