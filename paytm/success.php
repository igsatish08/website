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

if($isValid && $_POST["STATUS"] == "TXN_SUCCESS"){
    header("Location: success.php");
} else {
    header("Location: failed.php");
}
exit;
