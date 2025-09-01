<?php
include_once '../../config/Connection.php';
include_once '../../models/ElementStyles.php';

$data = json_decode(file_get_contents("php://input"));


if (isset($data)) {

    $connection = new Connection();
    $db = $connection->connect();
    $stylesservice = new ElementStyles($db);
    $stylesservice->updateStyles($data);
    echo json_encode(true);
}
echo json_encode(false);
