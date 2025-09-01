<?php
// api/collection-data/get-by-parent.php
include_once '../../config/Database.php';
include_once '../../models/CollectionDataQuery.php';

if (!isset($_GET['parentId'])) {
    echo json_encode(["error" => "Missing or invalid parentId"]);
    exit;
}

$parentId = $_GET['parentId'];
$collectionId = isset($_GET['collectionId']) ? $_GET['collectionId'] : '';
$database = new Database();
$db = $database->connect();

$service = new CollectionDataQuery($db);
$result = $service->getByParentId($parentId, $collectionId);

echo json_encode($result);
