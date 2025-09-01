<?php
include_once '../../config/Connection.php';
include_once '../../models/ProductCrud.php';

$connection = new Connection();
$db = $connection->connect();

$service = new ProductCrud($db);
$tablesResult = $service->listProducts(
    $_GET['featured'] ?? 0,
    $_GET['on_sale'] ?? 0,
    $_GET['category_id'] ?? 0
);
echo json_encode($tablesResult);
