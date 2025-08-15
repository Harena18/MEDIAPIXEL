<?php
// Database connection test file
// Use this to verify your database setup is working

header("Content-Type: application/json; charset=UTF-8");

try {
    include_once 'config/database.php';
    
    $database = new Database();
    $db = $database->getConnection();
    
    if($db) {
        // Test a simple query
        $stmt = $db->prepare("SELECT COUNT(*) as customer_count FROM customers");
        $stmt->execute();
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        echo json_encode([
            "status" => "success",
            "message" => "Database connection successful!",
            "customer_count" => $result['customer_count'],
            "database_info" => [
                "host" => "localhost",
                "database" => "customer_management",
                "php_version" => PHP_VERSION
            ]
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Database connection failed!"
        ]);
    }
} catch(Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => "Database error: " . $e->getMessage()
    ]);
}
?> 