// Función para desplazar la vista a una sección
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Datos de los álbumes con sus canciones, duraciones y colores
const albumsData = [
    {
        id: 'badbunny-unveranosinti',
        artist: 'Bad Bunny',
        album: 'Un Verano Sin Ti',
        genre: 'Reggaeton, Trap',
        price: '35.99',
        image: 'UN VERANO SIN TI.jPG',
        type: 'moderno',
        colors: ['#FFFFFF', '#4A90E2', '#8B4513'], // Blanco, Azul, Marrón (tierra)
        songs: [
            { title: 'Moscow Mule', duration: '3:05' },
            { title: 'Después de la Playa', duration: '3:50' },
            { title: 'Me Porto Bonito', duration: '2:58' },
            { title: 'Tití Me Preguntó', duration: '3:43' },
            { title: 'Un Ratito', duration: '2:56' },
            { title: 'Tarot', duration: '3:57' },
            { title: 'Party', duration: '3:47' },
            { title: 'Efecto', duration: '3:33' },
            { title: 'Pasarela', duration: '3:43' },
            { title: 'Ojitos Lindos', duration: '4:18' },
            { title: 'Andrea', duration: '5:39' },
            { title: 'Me Fui de Vacaciones', duration: '3:00' },
            { title: 'Aguacero', duration: '3:30' },
            { title: 'Enséñame a Bailar', duration: '3:34' },
            { title: 'Dos Mil 16', duration: '3:28' },
            { title: 'El Apagón', duration: '3:21' },
            { title: 'Otro Atardecer', duration: '4:04' },
            { title: 'La Corriente', duration: '3:18' },
            { title: 'Efecto (Remix)', duration: '3:33' }, // Ejemplo, no real
            { title: 'Yo No Soy Celoso', duration: '3:00' }, // Ejemplo, no real
        ],
        totalDuration: '1:21:59' // Duración total aproximada del álbum
    },
    {
        id: 'karolg-mananaserabonito',
        artist: 'Karol G',
        album: 'Mañana será bonito',
        genre: 'Reggaeton, Urbano',
        price: '32.50',
        image: 'MAÑANA_SERA_BONITO.jpg',
        type: 'moderno',
        colors: ['#FFC0CB', '#87CEEB', '#FFFF00'], // Rosa, Azul Cielo, Amarillo
        songs: [
            { title: 'Mientras Me Curo del Cora', duration: '2:45' },
            { title: 'TQG', duration: '3:17' },
            { title: 'Cairo', duration: '3:18' },
            { title: 'Amargura', duration: '2:50' },
            { title: 'Gucci Los Paños', duration: '3:06' },
            { title: 'Ojos Ferrari', duration: '3:00' },
            { title: 'Dañamos la Amistad', duration: '3:46' },
            { title: 'Pero Tú', duration: '3:03' },
            { title: 'Besties', duration: '3:00' },
            { title: 'Kármika', duration: '3:56' },
            { title: 'Mañana Será Bonito', duration: '3:30' },
            { title: 'Provenza', duration: '3:28' },
            { title: 'Gatúbela', duration: '3:47' },
            { title: 'CAIRO (Remix)', duration: '3:18' }, // Ejemplo, no real
            { title: 'BICHOTA', duration: '3:30' }, // Ejemplo, no real
        ],
        totalDuration: '0:56:59' // Duración total aproximada del álbum
    },
    {
        id: 'rauwalejandro-saturno',
        artist: 'Rauw Alejandro',
        album: 'Saturno',
        genre: 'Reggaeton, R&B',
        price: '34.00',
        image: 'SATURNO.jPG',
        type: 'moderno',
        colors: ['#FFFFFF', '#1A2B4C', '#8A2BE2'], // Blanco, Azul Oscuro, Morado
        songs: [
            { title: 'PUNTOS SUSPENSIVOS', duration: '2:09' },
            { title: 'LOKERA', duration: '3:03' },
            { title: 'DILE A ÉL', duration: '3:29' },
            { title: 'LEJOS DEL CIELO', duration: '3:28' },
            { title: 'CANDY', duration: '3:30' },
            { title: 'DEJAU', duration: '3:00' },
            { title: 'VERDE MENTA', duration: '3:00' },
            { title: 'LA CARTA', duration: '3:00' },
            { title: 'SATURNO', duration: '3:00' },
            { title: 'MASOQUISTA', duration: '3:00' },
            { title: 'CORAZÓN DESNUDA', duration: '3:00' },
            { title: 'DIABLO', duration: '3:00' },
            { title: 'EXTRAÑÁNDOTE', duration: '3:00' },
            { title: 'ESTOY BIEN', duration: '3:00' },
            { title: 'LA NOCHE', duration: '3:00' },
        ],
        totalDuration: '0:52:00' // Duración total aproximada del álbum
    },
    // Artistas Antiguos
    {
        id: 'thebeatles-abbeyroad',
        artist: 'The Beatles',
        album: 'Abbey Road',
        genre: 'Rock, Pop',
        price: '45.00',
        image: 'Abbey-Road-1536x1536-1.jpeg',
        type: 'antiguo',
        colors: ['#000000', '#FFFFFF', '#A9A9A9'], // Negro, Blanco, Gris
        songs: [
            { title: 'Come Together', duration: '4:20' },
            { title: 'Something', duration: '3:03' },
            { title: 'Maxwell\'s Silver Hammer', duration: '3:27' },
            { title: 'Oh! Darling', duration: '3:26' },
            { title: 'Octopus\'s Garden', duration: '2:51' },
            { title: 'I Want You (She\'s So Heavy)', duration: '7:47' },
            { title: 'Here Comes the Sun', duration: '3:05' },
            { title: 'Because', duration: '2:45' },
            { title: 'You Never Give Me Your Money', duration: '4:02' },
            { title: 'Sun King', duration: '2:26' },
            { title: 'Mean Mr. Mustard', duration: '1:06' },
            { title: 'Polythene Pam', duration: '1:12' },
            { title: 'She Came in Through the Bathroom Window', duration: '1:57' },
            { title: 'Golden Slumbers', duration: '1:31' },
            { title: 'Carry That Weight', duration: '1:36' },
            { title: 'The End', duration: '2:20' },
            { title: 'Her Majesty', duration: '0:23' }
        ],
        totalDuration: '0:47:03' // Duración total aproximada del álbum
    },
    {
        id: 'queen-anightattheopera',
        artist: 'Queen',
        album: 'A Night at the Opera',
        genre: 'Rock, Ópera Rock',
        price: '42.75',
        image: 'Queen_A_Night_At_The_Opera.png',
        type: 'antiguo',
        colors: ['#FFFFFF', '#FFD700', '#B22222'], // Blanco, Dorado, Rojo Ladrillo
        songs: [
            { title: 'Death on Two Legs', duration: '3:43' },
            { title: 'Lazing on a Sunday Afternoon', duration: '1:07' },
            { title: 'I\'m in Love with My Car', duration: '3:05' },
            { title: 'You\'re My Best Friend', duration: '2:50' },
            { title: '\'39', duration: '3:25' },
            { title: 'Sweet Lady', duration: '4:01' },
            { title: 'Seaside Rendezvous', duration: '2:13' },
            { title: 'The Prophet\'s Song', duration: '8:17' },
            { title: 'Love of My Life', duration: '3:38' },
            { title: 'Good Company', duration: '3:26' },
            { title: 'Bohemian Rhapsody', duration: '5:55' },
            { title: 'God Save the Queen', duration: '1:18' }
        ],
        totalDuration: '0:43:08' // Duración total aproximada del álbum
    },
    {
        id: 'ledzeppelin-iv',
        artist: 'Led Zeppelin',
        album: 'IV',
        genre: 'Hard Rock, Blues Rock',
        price: '40.00',
        image: '81x364UAGAL._SL1425_.jpg',
        type: 'antiguo',
        colors: ['#704214', '#A0522D', '#F5F5DC'], // Marrón, Siena, Crema
        songs: [
            { title: 'Black Dog', duration: '4:55' },
            { title: 'Rock and Roll', duration: '3:40' },
            { title: 'The Battle of Evermore', duration: '5:51' },
            { title: 'Stairway to Heaven', duration: '8:02' },
            { title: 'Misty Mountain Hop', duration: '4:38' },
            { title: 'Four Sticks', duration: '4:45' },
            { title: 'Going to California', duration: '3:31' },
            { title: 'When the Levee Breaks', duration: '7:08' }
        ],
        totalDuration: '0:42:30' // Duración total aproximada del álbum
    }
];

// Función para renderizar las tarjetas de vinilo
function renderVinylCards(albumsToRender) {
    const modernGrid = document.getElementById('modern-vinyl-grid');
    const ancientGrid = document.getElementById('ancient-vinyl-grid');

    // Limpiar grids existentes
    modernGrid.innerHTML = '';
    ancientGrid.innerHTML = '';

    // Si no hay álbumes para renderizar, mostrar un mensaje
    if (albumsToRender.length === 0) {
        modernGrid.innerHTML = '<p class="no-results-message">No se encontraron álbumes que coincidan con tu búsqueda.</p>';
        ancientGrid.innerHTML = ''; // Asegurarse de que el grid antiguo también esté vacío
        return;
    }

    // Ordenar los álbumes alfabéticamente por artista y luego por álbum
    albumsToRender.sort((a, b) => {
        const artistCompare = a.artist.localeCompare(b.artist);
        if (artistCompare !== 0) {
            return artistCompare;
        }
        return a.album.localeCompare(b.album);
    });

    albumsToRender.forEach(album => {
        const vinylCard = document.createElement('div');
        vinylCard.className = 'vinyl-card';
        vinylCard.dataset.albumId = album.id; // Guardar el ID del álbum

        vinylCard.innerHTML = `
            <img src="${album.image}" alt="${album.artist} - ${album.album}">
            <h3 data-artist="${album.artist}" data-album="${album.album}" data-genre="${album.genre}">${album.artist} - ${album.album}</h3>
            <p>Género: ${album.genre}</p>
            <p class="price">$${album.price}</p>
            <button class="add-to-cart">Añadir al carrito</button>
            <button class="generate-description-btn">✨ Generar Descripción ✨</button>
            <div class="description-output"></div>
        `;

        // Añadir evento de clic a la tarjeta completa para abrir detalles
        vinylCard.addEventListener('click', (event) => {
            // Evitar que el clic en los botones active la apertura de la nueva pestaña
            if (event.target.classList.contains('add-to-cart') || event.target.classList.contains('generate-description-btn')) {
                return;
            }
            localStorage.setItem('selectedAlbum', JSON.stringify(album)); // Guarda el objeto completo del álbum
            window.open('album-detail.html', '_blank'); // Abre en una nueva pestaña
        });

        if (album.type === 'moderno') {
            modernGrid.appendChild(vinylCard);
        } else {
            ancientGrid.appendChild(vinylCard);
        }
    });

    // Re-adjuntar listeners para generar descripción (ya que las tarjetas son nuevas)
    attachGenerateDescriptionListeners();
}

// Función para adjuntar listeners a los botones de descripción
function attachGenerateDescriptionListeners() {
    const generateButtons = document.querySelectorAll('.generate-description-btn');

    generateButtons.forEach(button => {
        button.addEventListener('click', async (event) => {
            const vinylCard = event.target.closest('.vinyl-card');
            const albumTitleElement = vinylCard.querySelector('h3');
            const artist = albumTitleElement.dataset.artist;
            const album = albumTitleElement.dataset.album;
            const genre = albumTitleElement.dataset.genre;
            const descriptionOutput = vinylCard.querySelector('.description-output');

            // Limpiar descripción anterior y mostrar cargando
            descriptionOutput.innerHTML = '<p class="loading-message">Generando descripción... ✨</p>';
            descriptionOutput.style.display = 'block'; // Asegurarse de que el contenedor sea visible

            const prompt = `Genera una descripción creativa y atractiva para el álbum "${album}" de "${artist}", destacando su género (${genre}) y por qué es un vinilo imprescindible para coleccionistas. Limita la descripción a 3-4 frases.`;

            let chatHistory = [];
            chatHistory.push({ role: "user", parts: [{ text: prompt }] });
            const payload = { contents: chatHistory };
            const apiKey = ""; // La clave API será proporcionada por el entorno de Canvas
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

            let retries = 0;
            const maxRetries = 5;
            const baseDelay = 1000; // 1 segundo

            while (retries < maxRetries) {
                try {
                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (!response.ok) {
                        if (response.status === 429 || response.status >= 500) {
                            const delay = baseDelay * Math.pow(2, retries);
                            retries++;
                            console.warn(`Error de API: ${response.status}. Reintentando en ${delay / 1000}s...`);
                            await new Promise(res => setTimeout(res, delay));
                            continue;
                        } else {
                            throw new Error(`Error de API: ${response.statusText}`);
                        }
                    }

                    const result = await response.json();
                    if (result.candidates && result.candidates.length > 0 &&
                        result.candidates[0].content && result.candidates[0].content.parts &&
                        result.candidates[0].content.parts.length > 0) {
                        const text = result.candidates[0].content.parts[0].text;
                        descriptionOutput.innerHTML = `<p>${text}</p>`;
                    } else {
                        descriptionOutput.innerHTML = '<p class="error-message">No se pudo generar la descripción. Inténtelo de nuevo.</p>';
                    }
                    break;
                } catch (error) {
                    console.error('Error al llamar a la API de Gemini:', error);
                    descriptionOutput.innerHTML = '<p class="error-message">Error de conexión. Inténtelo de nuevo más tarde.</p>';
                    break;
                }
            }

            if (retries === maxRetries) {
                descriptionOutput.innerHTML = '<p class="error-message">Demasiados intentos fallidos. No se pudo generar la descripción.</p>';
            }
        });
    });
}

// --- Lógica de búsqueda ---
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');

    // Función para realizar la búsqueda
    const performSearch = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredAlbums = albumsData.filter(album =>
            album.album.toLowerCase().includes(searchTerm) ||
            album.artist.toLowerCase().includes(searchTerm) ||
            album.genre.toLowerCase().includes(searchTerm)
        );
        renderVinylCards(filteredAlbums);
    };

    // Event listener para el botón de búsqueda
    searchButton.addEventListener('click', performSearch);

    // Event listener para la tecla "Enter" en el campo de búsqueda
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    });

    // Llamar a la función para renderizar todas las tarjetas al cargar la página inicialmente
    renderVinylCards(albumsData);
});
