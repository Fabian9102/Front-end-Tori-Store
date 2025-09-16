document.getElementById("login-form").addEventListener("submit", async function(e) {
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
      // Tu backend espera "username", por eso enviamos email como username
      body: JSON.stringify({ username: email, password })
    });

    const data = await response.json();

    if (response.ok) {
      mensaje.textContent = "✅ Inicio de sesión exitoso, redirigiendo...";
      mensaje.style.color = "green";

      // Guardar token o user en localStorage
      if (data.token) {
        // Si tu backend en el futuro devuelve un token
        localStorage.setItem("token", data.token);
      } else if (data.user) {
        // Si tu backend actual devuelve el usuario
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      // Redirigir al catálogo
      setTimeout(() => {
        window.location.href = "catalogo.html";
      }, 2000);

    } else {
      mensaje.textContent = "❌ " + (data.message || "Credenciales inválidas");
      mensaje.style.color = "red";
    }

  } catch (error) {
    console.error(error);
    mensaje.textContent = "⚠️ Error de conexión con el servidor.";
    mensaje.style.color = "red";
  }
});




