<?php
require_once("config.php");
require_once("PaytmChecksum.php");

$orderId = "VCN" . time();
$amount  = $_POST["amount"];

$params = array(
  "MID" => PAYTM_MID,
  "WEBSITE" => PAYTM_WEBSITE,
  "INDUSTRY_TYPE_ID" => INDUSTRY_TYPE,
  "CHANNEL_ID" => CHANNEL_ID,
  "ORDER_ID" => $orderId,
  "CUST_ID" => "VCNUSER",
  "TXN_AMOUNT" => $amount,
  "CALLBACK_URL" => CALLBACK_URL
);

$checksum = PaytmChecksum::generateSignature($params, PAYTM_MERCHANT_KEY);
?>

<html>
<body>

<h3>Redirecting to Paytm...</h3>

<form method="post" action="<?= PAYTM_ENV ?>/theia/processTransaction" name="paytmForm">

<?php
foreach($params as $k => $v){
  echo '<input type="hidden" name="'.$k.'" value="'.$v.'">';
}
?>

<input type="hidden" name="CHECKSUMHASH" value="<?= $checksum ?>">

</form>

<script>
document.paytmForm.submit();
</script>

</body>
</html>
