<?php
include_once '../../config/Connection.php';
include_once '../../models/Website.php';

$website = json_decode(file_get_contents("php://input"));

if (!$website || !isset($website->name)) {
    echo json_encode(['error' => 'Invalid request']);
    return;
}

$connection = new Connection();
$db = $connection->connect();

$service = new Website($db);
$tablesResult = $service->add($website);
echo json_encode($tablesResult);
