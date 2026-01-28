document.getElementById("regForm").addEventListener("submit", async e => {
  e.preventDefault();

  const form = new FormData(e.target);

  const res = await fetch("/api/reigster.php", {
    method: "POST",
    body: form
  });

  const data = await res.json();

  if(data.success){
    location.href = "/order-summary.html";
  } else {
    alert("Failed to submit");
  }
});
