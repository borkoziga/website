<?php
    session_start();

    $errors = [
        'register' => $_SESSION['register_error'] ?? '',
        'login' => $_SESSION['login_error'] ?? ''
    ];
    $active_form = $_SESSION['active_form'] ?? 'login';
    
    session_unset();

    function showError( $errors) {
        return !empty($errors) ? "<p class='error-message'>$errors</p>" : '';
    }
    function isActive($formName, $active_form) {
        return $formName === $active_form ? 'active' : '';
    }
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="login.css">
    <title>SignUp</title>
</head>
<body>
    <div class="container">
        <div class="form-box <?= isActive('login', $active_form); ?>" id="login-form">
            <form action="login_register.php" method="post">
                <h2>Login</h2>
                <?= showError($errors['login']); ?>
                <input type="email" name="email" placeholder="Email" required>
                <input type="password" name="password" placeholder="Password" required>
                <button type="submit" name="Login">Login</button>
                <p class="message">Don't have an account? <a href="#" onclick="showForm('register-form')">Register</a></p>
            </form>
        </div>

        <div class="form-box <?= isActive('register', $active_form); ?>" id="register-form">
            <form action="login_register.php" method="post">
                <h2>Register</h2>
                <?= showError($errors['register']); ?>
                <input type="text" name="username" placeholder="Username" required>
                <input type="email" name="email" placeholder="Email" required>
                <input type="password" name="password" placeholder="Password" required>
                <button type="submit" name="register">Register</button>
                <p class="message">Already registered? <a href="#" onclick="showForm('login-form')">Login</a></p>
            </form>
        </div>
    </div>
    <script src="login.js"></script>
</body>
</html>