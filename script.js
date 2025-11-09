// Buscar personajes en la API
function buscarPersonajes() {
    // Obtener los valores que el usuario escribió
    const nombre = document.getElementById('characterName').value;
    const estado = document.getElementById('statusFilter').value;

    // Construir la URL de la API con los filtros
    let url = 'https://rickandmortyapi.com/api/character';
            
// Agregar parámetros si el usuario escribió algo
const parametros = [];
if (nombre) {
    parametros.push(`name=${nombre}`);
}
if (estado) {
    parametros.push(`status=${estado}`);
}
            
// Si hay parámetros, agregarlos a la URL
if (parametros.length > 0) {
    url += '?' + parametros.join('&');
}

console.log('URL que vamos a consultar:', url);

// Mostrar el indicador de carga
document.getElementById('loading').style.display = 'block';
document.getElementById('results').style.display = 'none';
document.getElementById('noResults').style.display = 'none';

// Hacer la petición a la API
fetch(url)
    .then(respuesta => {
        // Verificar si la respuesta es exitosa
        if (!respuesta.ok) {
            throw new Error('No se encontraron personajes');
        }
        // Convertir la respuesta a JSON
        return respuesta.json();
    })
    .then(datos => {
        // Mostrar los datos
        console.log('Datos recibidos:', datos);
        mostrarPersonajes(datos.results);
    })
    .catch(error => {
        // Si hay un error, muestro un mensaje
        console.error('Error:', error);
        document.getElementById('loading').style.display = 'none';
        document.getElementById('noResults').style.display = 'block';
    });
}

// Mostrar los personajes en tarjetas
function mostrarPersonajes(personajes) {
    // Ocultar el indicador de carga
    document.getElementById('loading').style.display = 'none';
            
    // Si no hay personajes, mostrar mensaje
    if (personajes.length === 0) {
        document.getElementById('noResults').style.display = 'block';
        return;
    }
            
    // Mostrar la sección de resultados
    document.getElementById('results').style.display = 'block';
    document.getElementById('resultCount').textContent = personajes.length;
            
    // Limpiar resultados anteriores
    const contenedor = document.getElementById('charactersContainer');
    contenedor.innerHTML = '';

    // CREAR UNA TARJETA POR CADA PERSONAJE
    personajes.forEach(personaje => {
        // Determinar la clase del badge según el estado
        let claseEstado = 'status-unknown';
        if (personaje.status === 'Alive') {
            claseEstado = 'status-alive';
        } else if (personaje.status === 'Dead') {
            claseEstado = 'status-dead';
        }
                
        // Crear el HTML de la tarjeta
        const tarjeta = `
            <div class="col-md-4 col-sm-6">
                <div class="character-card card">
                    <img src="${personaje.image}" alt="${personaje.name}">
                    <div class="card-body">
                        <h5 class="card-title">${personaje.name}</h5>
                        <p class="card-text">
                            <span class="status-badge ${claseEstado}">
                                ${personaje.status}
                            </span>
                        </p>
                        <p class="card-text">
                            <strong>Especie:</strong> ${personaje.species}<br>
                            <strong>Género:</strong> ${personaje.gender}<br>
                            <strong>Ubicación:</strong> ${personaje.location.name}
                        </p>
                    </div>
                </div>
            </div>
        `;
                
        // Agregar la tarjeta al contenedor
        contenedor.innerHTML += tarjeta;
    });
}
        
// Escuchar cuando el usuario hace clic en buscar
document.getElementById('searchBtn').addEventListener('click', buscarPersonajes);
        
// Permitir buscar con la tecla Enter
document.getElementById('characterName').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        buscarPersonajes();
    }
});
        
// CARGAR ALGUNOS PERSONAJES AL INICIO
window.addEventListener('load', function() {
    buscarPersonajes();
});
