<?php
include_once '../../config/Connection.php';
include_once '../../models/Element.php';

$data = json_decode(file_get_contents("php://input"));

if (!$data || !is_array($data)) {
    echo json_encode(['error' => 'Invalid request']);
    return;
}

$connection = new Connection();
$db = $connection->connect();

$service = new Element($db);
$result = $service->updateBulk($data);
echo json_encode($result);
