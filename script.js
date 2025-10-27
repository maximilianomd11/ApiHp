const API_URL = 'https://api.potterdb.com/v1/characters?sort=name'; // Ordenar por nombre
const container = document.getElementById('characters-container');
const searchInput = document.getElementById('searchInput');
let charactersData = []; // Para almacenar los datos y poder filtrarlos localmente

/**
 * Función para crear y añadir una tarjeta de personaje al DOM.
 * @param {object} character - Objeto de datos del personaje.
 */
function createCharacterCard(character) {
    const attr = character.attributes;

    const card = document.createElement('div');
    card.classList.add('character-card');
    card.setAttribute('data-name', attr.name.toLowerCase()); // Para la búsqueda

    // **PARTE CORREGIDA:** Usamos 'hp.png' como URL de respaldo local.
    const defaultPlaceholder = 'hp.png'; 
    const imageUrl = attr.image || defaultPlaceholder; // Si attr.image es null/undefined, usa 'hp.png'.

    card.innerHTML = `
        <div class="card-image">
            <img src="${imageUrl}" alt="${attr.name}" onerror="this.onerror=null;this.src='${defaultPlaceholder}';">
        </div>
        <div class="card-info">
            <h2>${attr.name || 'Desconocido'}</h2>
            <p><strong>Casa:</strong> ${attr.house || 'N/A'}</p>
            <p><strong>Especie:</strong> ${attr.species || 'N/A'}</p>
            <p><strong>Género:</strong> ${attr.gender || 'N/A'}</p>
            <p><strong>Ocupación:</strong> ${attr.jobs ? attr.jobs[0] : 'N/A'}</p>
        </div>
    `;

    container.appendChild(card);
}

/**
 * Función principal para obtener datos de la API.
 */
async function fetchCharacters() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Limpiar mensaje de carga y el contenedor
        container.innerHTML = ''; 
        
        // Almacenar los datos completos
        charactersData = data.data; 

        // Mostrar cada personaje
        charactersData.forEach(createCharacterCard);

    } catch (error) {
        console.error('Error al obtener los datos de la API:', error);
        container.innerHTML = '<div class="loading-message" style="color: red;">¡Oh no! No pudimos conectar con el Archivo Mágico. Inténtalo de nuevo más tarde.</div>';
    }
}

/**
 * Función para filtrar los personajes basándose en el input de búsqueda.
 */
function filterCharacters() {
    const searchTerm = searchInput.value.toLowerCase();
    container.innerHTML = ''; // Limpiar el contenedor

    const filteredCharacters = charactersData.filter(character => {
        const name = character.attributes.name ? character.attributes.name.toLowerCase() : '';
        return name.includes(searchTerm);
    });

    if (filteredCharacters.length === 0) {
        container.innerHTML = `<div class="loading-message">No se encontró ningún personaje que coincida con "${searchInput.value}".</div>`;
    } else {
        filteredCharacters.forEach(createCharacterCard);
    }
}

// 1. Cargar los datos al iniciar la página
fetchCharacters();

// 2. Añadir el evento al campo de búsqueda
searchInput.addEventListener('keyup', filterCharacters);