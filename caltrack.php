
<?php
    session_start();
    require_once 'config.php';
    if (!isset($_SESSION['user_id'])) {
        header("Location: login.php");
        exit();
    }

        $user_id = $_SESSION["user_id"];
        $date = date('Y-m-d');

        if (isset($_POST['set_goal'])) {
            $goal = (int)$_POST['goal'] ?? 0;

            $stmt = $conn->prepare("SELECT * FROM calorie_tracker WHERE user_id=? AND date=?");
            $stmt->bind_param("is", $user_id, $date);
            $stmt->execute();
            $result = $stmt->get_result();
            $row = $result->fetch_assoc();

             if ($result->num_rows > 0) {
                
                $stmt = $conn->prepare("UPDATE calorie_tracker SET goal=?, remaining=? WHERE user_id=? AND date=?");
                $stmt->bind_param("iiis", $goal, $goal, $user_id, $date);
                $stmt->execute();
             }
             else {
                $stmt = $conn->prepare("INSERT INTO calorie_tracker (user_id, goal, consumed, remaining, date) VALUES (?, ?, 0, ?, ?)");
                $stmt->bind_param("iiis", $user_id, $goal, $goal, $date);
                $stmt->execute();
             }
            }

             if (isset($_POST['add_food'])) {
                $calories = (int)$_POST['calories'] ?? 0;

                $stmt = $conn->prepare("UPDATE calorie_tracker SET consumed = consumed + ?, remaining = remaining - ? WHERE user_id=? AND date=?");
                $stmt->bind_param("iiis", $calories, $calories, $user_id, $date);
                $stmt->execute();
             }

                $stmt = $conn->prepare("SELECT goal, consumed, remaining FROM calorie_tracker WHERE user_id=? AND date=?");
                $stmt->bind_param("is", $user_id, $date);
                $stmt->execute();
                $result = $stmt->get_result();
                $data = $result->fetch_assoc();


?>
<!DOCTYPE html>
<html>
    <head>
        <title>Calorie Tracker</title>
        <link rel="icon" href="calories123.png" type="image/png">
        <link rel="stylesheet" href="caltrack.css">
    </head>
    <body>
        <h1>
            <a href="mainpg.html">
                <div id="TitleBMI">PRLIFESTYLE</div>
            </a>
        </h1>
        <br>
        <br>
        <h1 style="font-size: 50px;text-align: center;">
            <span id="TitleWeb2">CALORIE TRACKER</span>
        </h1>
        <br>
        <br>
        <div id="Center">
            <form method="post">
            <input id="Goal" name="goal" type="number" placeholder="Calorie Goal">
            <br>    
            <br>
            <button id="Set" type="submit" class="pointer" name="set_goal">Set</button>
            <br>
            <br>
            </form>
        </div>

        <div class="row">
            <div class="cell">Remaining</div>
            <div class="cell">Consumed</div>
            <div class="cell">Target</div>
        </div>
        
        <div class="row">
            <div id="Remaining" class="cell1"><?= $data['remaining'] ?? '--' ?></div>
            <div id="Consumed" class="cell1"><?= $data['consumed'] ?? '--' ?></div>
            <div id="Target" class="cell1"><?= $data['goal'] ?? '--' ?></div>
        </div>
        <br>
    

        <div id="Center2">
            <form method="post">
            <input id="Eaten" name="calories" type="number" placeholder="Add Calories">
            <br>                <br>
            <button id="Save" type="submit" name="add_food" class="pointer">Save</button>
            </form>
        </div>

        <script src="caltrack.js"></script>
    </body>
</html>