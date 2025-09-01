<?php
// api/collection-data/list.php
include_once '../../config/Database.php';
include_once '../../models/CollectionDataQuery.php';

if (!isset($_GET['collection'])) {
    echo json_encode(["error" => "Missing collection name"]);
    exit;
}

$collection = $_GET['collection'];
$database = new Database();
$db = $database->connect();

$service = new CollectionDataQuery($db);
$result = $service->getAllByCollectionName($collection);

echo json_encode($result);
