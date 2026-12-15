<?php
declare(strict_types=1);
require_once __DIR__."/../src/Signature.php";
$body=file_get_contents("php://input") ?: "";
$sig=$_SERVER["HTTP_X_VEXORA_SIGNATURE"] ?? "";
$secret=getenv("VEXORA_WEBHOOK_SECRET") ?: "";
if(!\Vexora\Webhooks\Signature::verify($body,$sig,$secret)){http_response_code(401);exit("Invalid signature");}
http_response_code(202);echo "Accepted";
