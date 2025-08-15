<?php
// Include configuration
include_once 'config/config.php';

// Set CORS headers
foreach (Config::getCorsHeaders() as $header => $value) {
    header("$header: $value");
}

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Set content type
header("Content-Type: application/json; charset=UTF-8");

// Include required files
include_once 'config/database.php';
include_once 'models/Customer.php';
include_once 'models/Customization.php';
include_once 'models/Order.php';

// Get the request URI and method
$request_uri = $_SERVER['REQUEST_URI'];
$request_method = $_SERVER['REQUEST_METHOD'];

// Remove base path and query parameters
$path = parse_url($request_uri, PHP_URL_PATH);
$script_dir = dirname($_SERVER['SCRIPT_NAME']);
$path = str_replace($script_dir, '', $path);
$path_parts = explode('/', trim($path, '/'));

// Basic routing
if(empty($path_parts[0])) {
    // Root endpoint
    http_response_code(200);
    echo json_encode([
        "message" => "Mande io lty ann, SNBV",
        "api_url" => Config::getApiUrl(),
        "base_url" => Config::getBaseUrl(),
        "timestamp" => date('Y-m-d H:i:s'),
        "php_version" => PHP_VERSION
    ]);
    exit();
}

// Check if this is an API request
if($path_parts[0] === 'api' && isset($path_parts[1])) {
    $resource = $path_parts[1];
    $id = isset($path_parts[2]) ? $path_parts[2] : null;
} else {
    $resource = $path_parts[0];
    $id = isset($path_parts[1]) ? $path_parts[1] : null;
}

// Make sure $id is available globally for the included files
global $id;

// Route to appropriate endpoint
try {
    switch($resource) {
        case 'customers':
            include_once 'api/customers.php';
            break;
        case 'customizations':
            include_once 'api/customizations.php';
            break;
        case 'orders':
            include_once 'api/orders.php';
            break;
        case 'update-statuses':
            include_once 'api/update_statuses.php';
            break;
        case 'test':
            // Test endpoint for debugging
            $database = new Database();
            $test_result = $database->testConnection();
            echo json_encode([
                "message" => "Test endpoint",
                "database_test" => $test_result,
                "request_info" => [
                    "method" => $request_method,
                    "path" => $path,
                    "resource" => $resource,
                    "id" => $id
                ]
            ]);
            break;
        default:
            http_response_code(404);
            echo json_encode([
                "message" => "Endpoint not found", 
                "path" => $path, 
                "resource" => $resource, 
                "path_parts" => $path_parts,
                "available_endpoints" => [
                    "/" => "API root",
                    "/api/customers" => "Customers CRUD",
                    "/api/customizations" => "Customizations CRUD", 
                    "/api/orders" => "Orders CRUD",
                    "/api/update-statuses" => "Update order statuses",
                    "/test" => "Test endpoint"
                ]
            ]);
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "message" => "Internal server error",
        "error" => $e->getMessage(),
        "file" => $e->getFile(),
        "line" => $e->getLine()
    ]);
}
?>

