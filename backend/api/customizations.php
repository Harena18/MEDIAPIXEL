<?php
$database = new Database();
$db = $database->getConnection();
$customization = new Customization($db);

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if($id) {
            // Get single customization
            $customization->customization_id = $id;
            if($customization->readOne()) {
                $customization_arr = array(
                    "customization_id" => $customization->customization_id,
                    "customer_id" => $customization->customer_id,
                    "object_type" => $customization->object_type,
                    "size" => $customization->size,
                    "length" => $customization->length,
                    "width" => $customization->width,
                    "description" => $customization->description,
                    "created_at" => $customization->created_at,
                    "updated_at" => $customization->updated_at
                );
                http_response_code(200);
                echo json_encode($customization_arr);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Customization not found"));
            }
        } else {
            // Get all customizations or by customer
            $customer_id = isset($_GET['customer_id']) ? $_GET['customer_id'] : null;
            
            if($customer_id) {
                $customization->customer_id = $customer_id;
                $stmt = $customization->readByCustomer();
            } else {
                $stmt = $customization->read();
            }
            
            $num = $stmt->rowCount();
            
            if($num > 0) {
                $customizations_arr = array();
                $customizations_arr["records"] = array();
                
                while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                    extract($row);
                    $customization_item = array(
                        "customization_id" => $customization_id,
                        "customer_id" => $customer_id,
                        "customer_name" => isset($first_name) ? $first_name . " " . $last_name : null,
                        "object_type" => $object_type,
                        "size" => $size,
                        "length" => $length,
                        "width" => $width,
                        "description" => $description,
                        "created_at" => $created_at,
                        "updated_at" => $updated_at
                    );
                    array_push($customizations_arr["records"], $customization_item);
                }
                
                http_response_code(200);
                echo json_encode($customizations_arr);
            } else {
                http_response_code(200);
                echo json_encode(array("records" => array()));
            }
        }
        break;
        
    case 'POST':
        // Create customization
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->customer_id) && !empty($data->object_type)) {
            $customization->customer_id = $data->customer_id;
            $customization->object_type = $data->object_type;
            $customization->size = isset($data->size) ? $data->size : null;
            $customization->length = isset($data->length) ? $data->length : null;
            $customization->width = isset($data->width) ? $data->width : null;
            $customization->description = isset($data->description) ? $data->description : null;
            
            // Validate data
            $validation_errors = $customization->validate();
            if(!empty($validation_errors)) {
                http_response_code(400);
                echo json_encode(array("message" => "Validation failed", "errors" => $validation_errors));
                break;
            }
            
            if($customization->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Customization created successfully", "customization_id" => $customization->customization_id));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create customization"));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create customization. Data is incomplete"));
        }
        break;
        
    case 'PUT':
        // Update customization
        if(!$id) {
            http_response_code(400);
            echo json_encode(array("message" => "Customization ID is required"));
            break;
        }
        
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->customer_id) || !empty($data->object_type) || !empty($data->size) || !empty($data->length) || !empty($data->width) || !empty($data->description)) {
            $customization->customization_id = $id;
            
            if(!empty($data->customer_id)) $customization->customer_id = $data->customer_id;
            if(!empty($data->object_type)) $customization->object_type = $data->object_type;
            if(!empty($data->size)) $customization->size = $data->size;
            if(!empty($data->length)) $customization->length = $data->length;
            if(!empty($data->width)) $customization->width = $data->width;
            if(!empty($data->description)) $customization->description = $data->description;
            
            // Validate data
            $validation_errors = $customization->validate();
            if(!empty($validation_errors)) {
                http_response_code(400);
                echo json_encode(array("message" => "Validation failed", "errors" => $validation_errors));
                break;
            }
            
            if($customization->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "Customization updated successfully"));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update customization"));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update customization. Data is incomplete"));
        }
        break;
        
    case 'DELETE':
        // Delete customization
        if(!$id) {
            http_response_code(400);
            echo json_encode(array("message" => "Customization ID is required"));
            break;
        }
        
        $customization->customization_id = $id;
        
        if($customization->delete()) {
            http_response_code(200);
            echo json_encode(array("message" => "Customization deleted successfully"));
        } else {
            http_response_code(503);
            echo json_encode(array("message" => "Unable to delete customization"));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed"));
        break;
}
?>

