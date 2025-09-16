const API_URL = "https://backend-proyecto-production-c0dc.up.railway.app/";

// Cargar productos desde backend
async function cargarProductos() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener productos");

    const productos = await response.json();
    mostrarProductos(productos);
  } catch (error) {
    console.error("Error:", error);
  }
}

// Mostrar productos en catálogo
function mostrarProductos(productos) {
  const contenedor = document.getElementById("catalogo");
  contenedor.innerHTML = "";

  productos.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>${prod.descripcion}</p>
      <span class="precio">$${prod.precio}</span>
      <button onclick="agregarAlCarrito(${prod.id}, '${prod.nombre}', ${prod.precio}, '${prod.imagen}')">Añadir al carrito</button>
    `;

    contenedor.appendChild(card);
  });
}

// Añadir producto al carrito (localStorage)
function agregarAlCarrito(id, nombre, precio, imagen) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  const productoExistente = carrito.find(p => p.id === id);

  if (productoExistente) {
    productoExistente.cantidad += 1;
  } else {
    carrito.push({ id, nombre, precio, imagen, cantidad: 1 });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert(`${nombre} añadido al carrito`);
}

document.addEventListener("DOMContentLoaded", cargarProductos);

