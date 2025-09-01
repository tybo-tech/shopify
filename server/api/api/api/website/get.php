<?php
include_once '../../config/Connection.php';
include_once '../../models/Website.php';

$slug = $_GET['slug'];
$pageId = $_GET['pageId'] ?? '';
$dataId = $_GET['dataId'] ?? '';

if (!$slug || !isset($_GET['slug'])) {
    echo json_encode(['error' => 'Invalid request']);
    return;
}
if (empty($pageId))
    $pageId = 'home';

$connection = new Connection();
$db = $connection->connect();

$service = new Website($db);
$tablesResult = $service->get($slug, $pageId, $dataId);
echo json_encode($tablesResult);
