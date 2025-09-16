// URL de tu backend (ajústala a tu servidor, Railway, Render, etc.)
const API_URL = "https://backend-proyecto-production-c0dc.up.railway.app/";

// =============================
//   AÑADIR PRODUCTO AL CARRITO
// =============================
async function agregarAlCarrito(productoId, cantidad = 1) {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("⚠️ Debes iniciar sesión para añadir al carrito.");
    window.location.href = "login.html";
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ productoId, cantidad })
    });

    const data = await res.json();
    alert("✅ " + data.msg);
  } catch (error) {
    console.error("Error al añadir producto:", error);
    alert("❌ No se pudo añadir al carrito");
  }
}

// =============================
//   MOSTRAR PRODUCTOS DEL CARRITO
// =============================
async function mostrarCarrito() {
  const token = localStorage.getItem("token");
  const contenedor = document.getElementById("lista-carrito");
  const totalEl = document.getElementById("total");

  if (!token) {
    contenedor.innerHTML = "<p>⚠️ Debes iniciar sesión para ver tu carrito</p>";
    return;
  }

  try {
    const res = await fetch(API_URL, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    const carrito = await res.json();
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
      contenedor.innerHTML = "<p>🛒 El carrito está vacío</p>";
      if (totalEl) totalEl.textContent = "Total: $0";
      return;
    }

    let total = 0;

    carrito.forEach(item => {
      let div = document.createElement("div");
      div.classList.add("carrito-item");

      const subtotal = item.productoId.precio * item.cantidad;
      total += subtotal;

      div.innerHTML = `
        <p>
          <strong>${item.productoId.nombre}</strong> 
          - $${item.productoId.precio} x ${item.cantidad} 
          = $${subtotal}
        </p>
        <button onclick="eliminarDelCarrito('${item._id}')">❌ Eliminar</button>
      `;

      contenedor.appendChild(div);
    });

    if (totalEl) totalEl.textContent = "Total: $" + total;

  } catch (error) {
    console.error("Error al cargar carrito:", error);
    contenedor.innerHTML = "<p>❌ No se pudo cargar el carrito</p>";
  }
}

// =============================
//   ELIMINAR PRODUCTO DEL CARRITO
// =============================
async function eliminarDelCarrito(itemId) {
  const token = localStorage.getItem("token");
  try {
    const res = await fetch(`${API_URL}/${itemId}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });

    const data = await res.json();
    alert("🗑️ " + data.msg);
    mostrarCarrito();
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    alert("❌ No se pudo eliminar el producto");
  }
}

// =============================
//   EJECUTAR EN carrito.html
// =============================
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("lista-carrito")) {
    mostrarCarrito();
  }
});
