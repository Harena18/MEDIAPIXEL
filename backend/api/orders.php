<?php
$database = new Database();
$db = $database->getConnection();
$order = new Order($db);

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if($id) {
            // Get single order
            $order->order_id = $id;
            if($order->readOne()) {
                $order_arr = array(
                    "order_id" => $order->order_id,
                    "customization_id" => $order->customization_id,
                    "order_date" => $order->order_date,
                    "collection_date" => $order->collection_date,
                    "customization_status" => $order->customization_status,
                    "is_completed" => $order->is_completed,
                    "created_at" => $order->created_at,
                    "updated_at" => $order->updated_at
                );
                http_response_code(200);
                echo json_encode($order_arr);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Order not found"));
            }
        } else {
            // Get all orders or by customization
            $customization_id = isset($_GET['customization_id']) ? $_GET['customization_id'] : null;
            
            if($customization_id) {
                $order->customization_id = $customization_id;
                $stmt = $order->readByCustomization();
            } else {
                $stmt = $order->read();
            }
            
            $num = $stmt->rowCount();
            
            if($num > 0) {
                $orders_arr = array();
                $orders_arr["records"] = array();
                
                while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                    extract($row);
                    
                    // Calculate current status
                    $current_date = date('Y-m-d');
                    if($is_completed) {
                        $current_status = 'Completed';
                    } elseif($current_date > $collection_date) {
                        $current_status = 'Late';
                    } else {
                        $current_status = 'In Progress';
                    }
                    
                    $order_item = array(
                        "order_id" => $order_id,
                        "customization_id" => $customization_id,
                        "customer_name" => isset($first_name) ? $first_name . " " . $last_name : null,
                        "object_type" => isset($object_type) ? $object_type : null,
                        "customization_description" => isset($customization_description) ? $customization_description : null,
                        "order_date" => $order_date,
                        "collection_date" => $collection_date,
                        "customization_status" => $current_status,
                        "is_completed" => $is_completed,
                        "created_at" => $created_at,
                        "updated_at" => $updated_at
                    );
                    array_push($orders_arr["records"], $order_item);
                }
                
                http_response_code(200);
                echo json_encode($orders_arr);
            } else {
                http_response_code(200);
                echo json_encode(array("records" => array()));
            }
        }
        break;
        
    case 'POST':
        // Create order
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->customization_id) && !empty($data->order_date) && !empty($data->collection_date)) {
            $order->customization_id = $data->customization_id;
            $order->order_date = $data->order_date;
            $order->collection_date = $data->collection_date;
            $order->is_completed = isset($data->is_completed) ? $data->is_completed : false;
            
            // Validate data
            $validation_errors = $order->validate();
            if(!empty($validation_errors)) {
                http_response_code(400);
                echo json_encode(array("message" => "Validation failed", "errors" => $validation_errors));
                break;
            }
            
            if($order->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Order created successfully", "order_id" => $order->order_id));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create order"));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create order. Data is incomplete"));
        }
        break;
        
    case 'PUT':
        // Update order
        if(!$id) {
            http_response_code(400);
            echo json_encode(array("message" => "Order ID is required"));
            break;
        }
        
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->customization_id) || !empty($data->order_date) || !empty($data->collection_date) || isset($data->is_completed)) {
            $order->order_id = $id;
            
            if(!empty($data->customization_id)) $order->customization_id = $data->customization_id;
            if(!empty($data->order_date)) $order->order_date = $data->order_date;
            if(!empty($data->collection_date)) $order->collection_date = $data->collection_date;
            if(isset($data->is_completed)) $order->is_completed = $data->is_completed;
            
            // Validate data
            $validation_errors = $order->validate();
            if(!empty($validation_errors)) {
                http_response_code(400);
                echo json_encode(array("message" => "Validation failed", "errors" => $validation_errors));
                break;
            }
            
            if($order->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "Order updated successfully"));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update order"));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update order. Data is incomplete"));
        }
        break;
        
    case 'DELETE':
        // Delete order
        if(!$id) {
            http_response_code(400);
            echo json_encode(array("message" => "Order ID is required"));
            break;
        }
        
        $order->order_id = $id;
        
        if($order->delete()) {
            http_response_code(200);
            echo json_encode(array("message" => "Order deleted successfully"));
        } else {
            http_response_code(503);
            echo json_encode(array("message" => "Unable to delete order"));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed"));
        break;
}
?>

