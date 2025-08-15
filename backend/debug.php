<?php
echo "<h2>Debug Information</h2>";
echo "<pre>";

echo "REQUEST_URI: " . $_SERVER['REQUEST_URI'] . "\n";
echo "REQUEST_METHOD: " . $_SERVER['REQUEST_METHOD'] . "\n";
echo "SCRIPT_NAME: " . $_SERVER['SCRIPT_NAME'] . "\n";
echo "PHP_SELF: " . $_SERVER['PHP_SELF'] . "\n";

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
echo "Parsed Path: " . $path . "\n";

$path = str_replace('/customer-management-app/backend', '', $path);
echo "Path after replacement: " . $path . "\n";

$path_parts = explode('/', trim($path, '/'));
echo "Path parts: ";
print_r($path_parts);

echo "\n\nGET parameters: ";
print_r($_GET);

echo "\n\nPOST data: ";
print_r($_POST);

echo "</pre>";
?>
