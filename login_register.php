<?php

    session_start();
    require_once 'config.php';

    if (isset($_POST['register'])) {

        $name = $conn->real_escape_string($_POST['username']);
        $email = $conn->real_escape_string($_POST['email']);
        $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
        
        $checkEmail = $conn->query("SELECT * FROM users WHERE email = '$email'");
            
        if ($checkEmail->num_rows > 0) {
            $_SESSION['register_error'] = "Email is already registered.";
            $_SESSION['active_form'] = 'register';

        } else {
            $conn->query("INSERT INTO users (username, email, password) VALUES ('$name', '$email', '$password')");
        }
        header("Location: login.php");
        exit();
    }

    if (isset($_POST['Login'])) {
        $email = $conn->real_escape_string($_POST['email']);
        $password = $_POST['password'];

        $result = $conn->query("SELECT * FROM users WHERE email = '$email'");
        if ($result->num_rows > 0) {
            $user = $result->fetch_assoc();

            if (password_verify($password, $user['password'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['email'] = $user['email'];
            $_SESSION['username'] = $user['username'];
            header("Location: mainpg.html");
            exit();
            }
            else {
                $_SESSION['login_error'] = "Incorrect password.";
                $_SESSION['active_form'] = 'login';

}


        } 
        else {
            $_SESSION['login_error'] = "No account found with that email.";
            $_SESSION['active_form'] = 'login';
        }
        header("Location: login.php");
        exit();
    }