import { obtenerPeliculas, agregarPelicula } from "../Services/servicioPelicula.js";

const contenedor = document.getElementById("contenedorPeliculas");
const btnAgregar = document.getElementById("btnAgregar");

// Inputs del formulario
const inputTitulo = document.getElementById("titulo");
const inputPoster = document.getElementById("poster");
const inputGenero = document.getElementById("genero");
const inputAnio = document.getElementById("anio");

// Mostrar películas en tarjetas
async function mostrarPeliculas() {
  contenedor.innerHTML = "Cargando...";
  const peliculas = await obtenerPeliculas();
  contenedor.innerHTML = "";

  peliculas.forEach(peli => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
    tarjeta.innerHTML = `
      <img src="${peli.poster}" alt="${peli.titulo}">
      <h3>${peli.titulo}</h3>
      <p><b>Género:</b> ${peli.genero}</p>
      <p><b>Año:</b> ${peli.anio_lanzamiento}</p>
    `;
    contenedor.appendChild(tarjeta);
  });
}

// Evento para agregar películas
btnAgregar.addEventListener("click", async () => {
  const nuevaPelicula = {
    titulo: inputTitulo.value,
    poster: inputPoster.value,
    genero: inputGenero.value,
    anio_lanzamiento: parseInt(inputAnio.value)
  };

  if (!nuevaPelicula.titulo || !nuevaPelicula.poster || !nuevaPelicula.genero || !nuevaPelicula.anio_lanzamiento) {
    alert("Por favor completa todos los campos.");
    return;
  }

  await agregarPelicula(nuevaPelicula);
  inputTitulo.value = "";
  inputPoster.value = "";
  inputGenero.value = "";
  inputAnio.value = "";

  mostrarPeliculas();
});

// Al cargar la página
mostrarPeliculas();
