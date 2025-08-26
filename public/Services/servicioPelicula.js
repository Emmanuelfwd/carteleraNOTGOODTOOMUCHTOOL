const API_KEY = 'fcb02a8d95b252a999f1947d614d789d';
const BASE_URL = 'https://api.themoviedb.org/3';


async function obtenerPeliculas() {
  try {
    const respuesta = await fetch("http://localhost:3001/peliculas");
    return await respuesta.json();
  } catch (error) {
    console.error("Error al obtener películas:", error);
  }
}

/* Agregar película */
async function agregarPelicula(pelicula) {
  try {
    const respuesta = await fetch("http://localhost:3001/peliculas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pelicula)
    });
    return await respuesta.json();
  } catch (error) {
    console.error("Error al agregar película:", error);
  }
}
async function obtenerPeliculasPopulares() {
  try {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return [];
  }
}

async function deletePeli(id) {
  try {
    const response = await fetch(`http://localhost:3001/peliculas/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!response.ok) throw new Error("No se pudo eliminar la película");
    return await response.json();
  } catch (error) {
    console.error("Error al eliminar película:", error);
    throw error;
  }
}

export { obtenerPeliculas, agregarPelicula,obtenerPeliculasPopulares,deletePeli };
