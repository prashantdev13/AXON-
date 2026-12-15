<?php
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: *");

$method = $_SERVER["REQUEST_METHOD"] ?? "GET";
if ($method === "GET") {
    echo json_encode([
        "status" => "ok",
        "service" => "axon-php-gateway"
    ]);
    exit;
}

$raw = file_get_contents("php://input");
$data = json_decode($raw ?: "{}", true);
$task = isset($data["task"]) ? trim((string)$data["task"]) : "";

if ($task === "") {
    http_response_code(400);
    echo json_encode(["error" => "task is required"]);
    exit;
}

echo json_encode([
    "status" => "accepted",
    "gateway" => "php",
    "task" => $task
]);
