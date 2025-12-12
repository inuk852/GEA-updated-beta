// src/main.js
const isAlreadyInLogin = location.pathname.endsWith("/src/pages/login.html");

if (!isAlreadyInLogin) {
  // En Vite puedes navegar a htmls dentro de /src (en dev) usando su ruta.
  location.replace("/src/pages/login.html");
}
