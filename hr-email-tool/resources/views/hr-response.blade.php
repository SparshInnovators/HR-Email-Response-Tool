<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: #007bff;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 5px 5px 0 0;
        }
        .content {
            background: #f9f9f9;
            padding: 20px;
            border-radius: 0 0 5px 5px;
        }
        .footer {
            text-align: center;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>HR Department</h1>
    </div>
    
    <div class="content">
        @if($status === 'selected')
        <p>Dear {{ $candidateName }},</p>
        
        <p>We are pleased to inform you that you have been selected for the position of <strong>{{ $position }}</strong>.</p>
        
        <p>Please reply to this email to confirm your acceptance.</p>
        @else
        <p>Dear {{ $candidateName }},</p>
        
        <p>Thank you for applying for the position of <strong>{{ $position }}</strong>.</p>
        
        <p>We regret to inform you that we have decided to move forward with other candidates.</p>
        
        <p>We appreciate your interest in our company and encourage you to apply for future positions that match your skills and experience.</p>
        @endif
        
        <p>Best regards,<br>
        HR Team</p>
    </div>
    
    <div class="footer">
        <p>This is an automated message. Please do not reply to this email.</p>
    </div>
</body>
</html>