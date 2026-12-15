<?php
header("Content-Type: application/json");
echo json_encode([
    "project" => "Axon",
    "module"  => "PHP",
    "status"  => "ready"
]);
?>
