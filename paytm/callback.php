<?php
require_once("config.php");
require_once("PaytmChecksum.php");

$paytmParams = $_POST;
$checksum = $_POST["CHECKSUMHASH"] ?? "";

$isValid = PaytmChecksum::verifySignature(
    $paytmParams,
    PAYTM_MERCHANT_KEY,
    $checksum
);

if(!$isValid){
    header("Location: failed.php");
    exit;
}

// ✅ Payment success confirmed
if($_POST["STATUS"] === "TXN_SUCCESS"){

    // ------------------------------------
    // 🔁 AUTO RENEW CLOUDRADIUS
    // ------------------------------------

    $cloudToken = "PASTE_CLOUDRADIUS_TOKEN_HERE";   // later store securely
    $accId = $_POST["CUST_ID"];                     // Or fetch from session
    $amount = $_POST["TXN_AMOUNT"];

    $payload = json_encode([
        "acc_id" => $accId,
        "amount" => $amount
    ]);

    $ch = curl_init("https://cloud10user.oneradius.com/api/renew");

    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            "Authorization: Bearer $cloudToken",
            "Content-Type: application/json"
        ],
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_TIMEOUT => 15
    ]);

    $response = curl_exec($ch);
    curl_close($ch);

    // Optional: log response
    file_put_contents("renew.log", date("Y-m-d H:i:s") . " " . $response . PHP_EOL, FILE_APPEND);

    // ------------------------------------
    // ✅ Redirect to success page
    // ------------------------------------
    header("Location: success.php");
    exit;
}

header("Location: failed.php");
exit;
