<?php
include_once '../../config/Connection.php';
include_once '../../models/Element.php';
include_once '../../models/ElementStyles.php';

$data = json_decode(file_get_contents("php://input"));

if (!$data || !isset($data->tag)) {
    echo json_encode(['error' => 'Invalid request']);
    return;
}

$connection = new Connection();
$db = $connection->connect();

$service = new Element($db);
$result = $service->add($data);
if (isset($data->styles) && $result) {
    $stylesservice = new ElementStyles($db);
    $stylesservice->addStyles(
        $result,
        $data->tag,
        $data->websiteId,
        $data->pageId,
        $data->styles->pcStyles,
        $data->styles->tabStyles,
        $data->styles->phoneStyles
    );
}
echo json_encode($tablesResult);
