<?php
$database = new Database();
$db = $database->getConnection();
$customer = new Customer($db);

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if($id) {
            // Get single customer
            $customer->customer_id = $id;
            if($customer->readOne()) {
                $customer_arr = array(
                    "customer_id" => $customer->customer_id,
                    "first_name" => $customer->first_name,
                    "last_name" => $customer->last_name,
                    "phone_number" => $customer->phone_number,
                    "email" => $customer->email,
                    "created_at" => $customer->created_at,
                    "updated_at" => $customer->updated_at
                );
                http_response_code(200);
                echo json_encode($customer_arr);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Customer not found"));
            }
        } else {
            // Get all customers
            $stmt = $customer->read();
            $num = $stmt->rowCount();
            
            if($num > 0) {
                $customers_arr = array();
                $customers_arr["records"] = array();
                
                while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                    extract($row);
                    $customer_item = array(
                        "customer_id" => $customer_id,
                        "first_name" => $first_name,
                        "last_name" => $last_name,
                        "phone_number" => $phone_number,
                        "email" => $email,
                        "created_at" => $created_at,
                        "updated_at" => $updated_at
                    );
                    array_push($customers_arr["records"], $customer_item);
                }
                
                http_response_code(200);
                echo json_encode($customers_arr);
            } else {
                http_response_code(200);
                echo json_encode(array("records" => array()));
            }
        }
        break;
        
    case 'POST':
        // Create customer
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->first_name) && !empty($data->last_name) && !empty($data->phone_number) && !empty($data->email)) {
            $customer->first_name = $data->first_name;
            $customer->last_name = $data->last_name;
            $customer->phone_number = $data->phone_number;
            $customer->email = $data->email;
            
            // Validate data
            $validation_errors = $customer->validate();
            if(!empty($validation_errors)) {
                http_response_code(400);
                echo json_encode(array("message" => "Validation failed", "errors" => $validation_errors));
                break;
            }
            
            if($customer->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Customer created successfully", "customer_id" => $customer->customer_id));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create customer"));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create customer. Data is incomplete"));
        }
        break;
        
    case 'PUT':
        // Update customer
        if(!$id) {
            http_response_code(400);
            echo json_encode(array("message" => "Customer ID is required"));
            break;
        }
        
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->first_name) || !empty($data->last_name) || !empty($data->phone_number) || !empty($data->email)) {
            $customer->customer_id = $id;
            
            if(!empty($data->first_name)) $customer->first_name = $data->first_name;
            if(!empty($data->last_name)) $customer->last_name = $data->last_name;
            if(!empty($data->phone_number)) $customer->phone_number = $data->phone_number;
            if(!empty($data->email)) $customer->email = $data->email;
            
            // Validate data
            $validation_errors = $customer->validate();
            if(!empty($validation_errors)) {
                http_response_code(400);
                echo json_encode(array("message" => "Validation failed", "errors" => $validation_errors));
                break;
            }
            
            if($customer->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "Customer updated successfully"));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update customer"));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update customer. Data is incomplete"));
        }
        break;
        
    case 'DELETE':
        // Delete customer
        if(!$id) {
            http_response_code(400);
            echo json_encode(array("message" => "Customer ID is required"));
            break;
        }
        
        $customer->customer_id = $id;
        
        if($customer->delete()) {
            http_response_code(200);
            echo json_encode(array("message" => "Customer deleted successfully"));
        } else {
            http_response_code(503);
            echo json_encode(array("message" => "Unable to delete customer"));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed"));
        break;
}
?>

