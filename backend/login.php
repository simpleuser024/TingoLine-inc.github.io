<?php
session_start();
require_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

header('Content-Type: application/json');

$response = array('success' => false, 'errors' => array(), 'message' => '');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    // Validation
    if (empty($email)) {
        $response['errors'][] = "Email is required";
    }
    
    if (empty($password)) {
        $response['errors'][] = "Password is required";
    }
    
    if (empty($response['errors'])) {
        if ($db) {
            try {
                // Get user by email
                $query = "SELECT id, fullname, email, password FROM users WHERE email = :email";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':email', $email);
                $stmt->execute();
                
                if ($stmt->rowCount() == 1) {
                    $user = $stmt->fetch(PDO::FETCH_ASSOC);
                    
                    // Verify password
                    if (password_verify($password, $user['password'])) {
                        // Set session
                        $_SESSION['user_id'] = $user['id'];
                        $_SESSION['user_name'] = $user['fullname'];
                        $_SESSION['user_email'] = $user['email'];
                        $_SESSION['logged_in'] = true;
                        
                        $response['success'] = true;
                        $response['message'] = "Login successful!";
                    } else {
                        $response['errors'][] = "Invalid email or password";
                    }
                } else {
                    $response['errors'][] = "Invalid email or password";
                }
            } catch(PDOException $e) {
                $response['errors'][] = "Database error: " . $e->getMessage();
            }
        } else {
            $response['errors'][] = "Database connection failed";
        }
    }
} else {
    $response['errors'][] = "Invalid request method";
}

echo json_encode($response);
?>