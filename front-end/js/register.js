document.getElementById("register-form").addEventListener("submit", async function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("mensaje");

  try {
    const response = await fetch("https://backend-proyecto-production-c0dc.up.railway.app/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      // Tu backend actual esperaría "username"
      body: JSON.stringify({ username: email, password })
    });

    const data = await response.json();

    if (response.ok) {
      mensaje.textContent = "✅ Registro exitoso, ahora puedes iniciar sesión";
      mensaje.style.color = "green";
    } else {
      mensaje.textContent = "❌ " + (data.message || "No se pudo registrar");
      mensaje.style.color = "red";
    }

  } catch (error) {
    console.error(error);
    mensaje.textContent = "⚠️ Error de conexión con el servidor.";
    mensaje.style.color = "red";
  }
});



