import { obtenerPeliculas, agregarPelicula,obtenerPeliculasPopulares,deletePeli } from "../Services/servicioPelicula.js";

const contenedor = document.getElementById("contenedorPeliculas");
const btnAgregar = document.getElementById("btnAgregar");
const btnPopulares = document.getElementById('btnPopulares');
const listaPeliculas = document.getElementById('listaPopulares');
const inputTitulo = document.getElementById("titulo");
const inputPoster = document.getElementById("poster");
const inputGenero = document.getElementById("genero");
const inputAnio = document.getElementById("anio");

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

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    tarjeta.appendChild(btnEliminar)
    contenedor.appendChild(tarjeta);
      btnEliminar.addEventListener("click", async function () {
          try {
            await deletePeli(peli.id); 
            tarjeta.remove();            
          } catch (error) {
            console.error("Error al eliminar peli:", error);
          }
        });
  });
}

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


function mostrarPopulares(peliculas) {
  listaPeliculas.innerHTML = '';

  peliculas.forEach(peli => {
    const tarjeta = document.createElement('div');
    tarjeta.classList.add('tarjeta');

    const titulo = peli.title;
    const poster = peli.poster_path 
      ? `https://image.tmdb.org/t/p/w500${peli.poster_path}` 
      : '';
    const anio = peli.release_date ? peli.release_date.slice(0, 4) : 'Desconocido';

    tarjeta.innerHTML = `
      <h3>${titulo}</h3>
      ${poster ? `<img src="${poster}" alt="${titulo}">` : ''}
      <p><b>Año:</b> ${anio}</p>
    `;
    listaPeliculas.appendChild(tarjeta);
  

  });


}

btnPopulares.addEventListener('click', async () => {
  btnPopulares.disabled = true;
  btnPopulares.textContent = 'Loading...';

  const peliculas = await obtenerPeliculasPopulares();
  mostrarPopulares(peliculas);

  btnPopulares.disabled = false;
  btnPopulares.textContent = 'Show Popular Movies';
});

mostrarPeliculas();
