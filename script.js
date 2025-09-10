const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); 

  const data = new FormData(form);
  const response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: {
      'Accept': 'application/json'
    }
  });

  if (response.ok) {
    alert("Email Send Sucessfully, We Will Contact You Soon");
    form.reset();
  } else {
    alert("Error Sending Email");
  }
});
