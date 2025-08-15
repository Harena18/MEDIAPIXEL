<?php
// Universal configuration file that works on any computer
class Config {
    // Auto-detect the base URL
    public static function getBaseUrl() {
        $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'];
        $script_name = $_SERVER['SCRIPT_NAME'];
        
        // Remove the filename from the path
        $path = dirname($script_name);
        
        // If we're in the api folder, go up one level
        if (strpos($path, '/api') !== false) {
            $path = dirname($path);
        }
        
        return $protocol . '://' . $host . $path;
    }
    
    // Get API base URL
    public static function getApiUrl() {
        return self::getBaseUrl() . '/api';
    }
    
    // Database configuration
    public static function getDatabaseConfig() {
        return [
            'host' => 'localhost',
            'dbname' => 'customer_management',
            'username' => 'root',
            'password' => '',
            'charset' => 'utf8mb4'
        ];
    }
    
    // CORS settings
    public static function getCorsHeaders() {
        return [
            'Access-Control-Allow-Origin' => '*',
            'Access-Control-Allow-Methods' => 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers' => 'Content-Type, Authorization, X-Requested-With',
            'Access-Control-Max-Age' => '3600'
        ];
    }
}
?>
