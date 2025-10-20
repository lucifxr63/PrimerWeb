// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const saludoBtn = document.getElementById('saludoBtn');
    const contactForm = document.getElementById('contactForm');
    const navLinks = document.querySelectorAll('.nav-list a');

    // 1. Función para mostrar la galería de aves
    function mostrarGaleria() {
        // Crear el contenedor de la galería
        const galeria = document.createElement('div');
        galeria.className = 'galeria-modal';
        galeria.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
            box-sizing: border-box;
        `;

        // Título de la galería
        const titulo = document.createElement('h2');
        titulo.textContent = 'Galería de Aves de Sudáfrica';
        titulo.style.color = 'white';
        titulo.style.marginBottom = '20px';
        titulo.style.textAlign = 'center';

        // Contenedor de imágenes
        const contenedorImagenes = document.createElement('div');
        contenedorImagenes.style.display = 'grid';
        contenedorImagenes.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
        contenedorImagenes.style.gap = '15px';
        contenedorImagenes.style.width = '90%';
        contenedorImagenes.style.maxWidth = '1200px';
        contenedorImagenes.style.overflowY = 'auto';
        contenedorImagenes.style.maxHeight = '70vh';
        contenedorImagenes.style.padding = '10px';

        // Array de aves de ejemplo
        const aves = [
            { nombre: 'Águila Pescadora', imagen: '🦅', descripcion: 'Especie común en las costas de Sudáfrica' },
            { nombre: 'Flamenco', imagen: '🦩', descripcion: 'Encontrado en humedales del norte' },
            { nombre: 'Pavo Real', imagen: '🦚', descripcion: 'Especie introducida en la región' },
            { nombre: 'Búho', imagen: '🦉', descripcion: 'Cazador nocturno de los bosques' },
            { nombre: 'Colibrí', imagen: '🐦', descripcion: 'Pequeño y colorido, común en jardines' },
            { nombre: 'Loro Gris', imagen: '🦜', descripcion: 'Conocido por su inteligencia' }
        ];

        // Crear tarjetas para cada ave
        aves.forEach(ave => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta-ave';
            tarjeta.style.background = 'white';
            tarjeta.style.borderRadius = '10px';
            tarjeta.style.padding = '15px';
            tarjeta.style.textAlign = 'center';
            tarjeta.style.transition = 'transform 0.3s';
            
            tarjeta.innerHTML = `
                <div style="font-size: 3rem; margin-bottom: 10px;">${ave.imagen}</div>
                <h3 style="margin: 10px 0;">${ave.nombre}</h3>
                <p style="font-size: 0.9em; color: #555;">${ave.descripcion}</p>
            `;

            // Efecto hover
            tarjeta.addEventListener('mouseenter', () => {
                tarjeta.style.transform = 'scale(1.05)';
                tarjeta.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
            });

            tarjeta.addEventListener('mouseleave', () => {
                tarjeta.style.transform = 'scale(1)';
                tarjeta.style.boxShadow = 'none';
            });

            contenedorImagenes.appendChild(tarjeta);
        });

        // Botón para cerrar
        const botonCerrar = document.createElement('button');
        botonCerrar.textContent = 'Cerrar Galería';
        botonCerrar.style.marginTop = '20px';
        botonCerrar.style.padding = '10px 20px';
        botonCerrar.style.background = '#e74c3c';
        botonCerrar.style.color = 'white';
        botonCerrar.style.border = 'none';
        botonCerrar.style.borderRadius = '5px';
        botonCerrar.style.cursor = 'pointer';
        botonCerrar.style.fontSize = '1em';
        botonCerrar.style.transition = 'background 0.3s';
        
        botonCerrar.addEventListener('mouseenter', () => {
            botonCerrar.style.background = '#c0392b';
        });
        
        botonCerrar.addEventListener('mouseleave', () => {
            botonCerrar.style.background = '#e74c3c';
        });
        
        // Cerrar al hacer clic en el botón
        botonCerrar.addEventListener('click', () => {
            document.body.removeChild(galeria);
        });

        // Cerrar al hacer clic fuera del contenido
        galeria.addEventListener('click', (e) => {
            if (e.target === galeria) {
                document.body.removeChild(galeria);
            }
        });

        // Agregar elementos al modal
        galeria.appendChild(titulo);
        galeria.appendChild(contenedorImagenes);
        galeria.appendChild(botonCerrar);

        // Agregar el modal al body
        document.body.appendChild(galeria);
    }

    // Evento para el botón de la galería
    if (saludoBtn) {
        saludoBtn.addEventListener('click', mostrarGaleria);
        saludoBtn.style.cursor = 'pointer';
    }

    // 2. Manejo del envío del formulario
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir envío por defecto
            
            // Obtener valores del formulario
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Validación simple
            if (nombre && email && mensaje) {
                // Aquí iría el código para enviar el formulario
                console.log('Formulario enviado:', { nombre, email, mensaje });
                alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado.`);
                contactForm.reset(); // Limpiar el formulario
            } else {
                alert('Por favor completa todos los campos del formulario.');
            }
        });
    }

    // 3. Suavizar el desplazamiento para los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Cambiar el estilo del header al hacer scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.padding = '1.5rem 0';
            header.style.boxShadow = 'none';
        }
    });

    // 5. Cargar más contenido dinámicamente (ejemplo)
    function cargarMasContenido() {
        // Simular carga de más contenido
        console.log('Cargando más contenido...');
        // Aquí iría el código para cargar más contenido
    }

    // Llamar a la función cuando el usuario llegue al final de la página
    window.addEventListener('scroll', function() {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100) {
            cargarMasContenido();
        }
    });
});

// 6. Función para mostrar/ocultar el botón de ir arriba
window.onscroll = function() {
    const btnTop = document.getElementById('btnTop');
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        btnTop.style.display = 'block';
    } else {
        btnTop.style.display = 'none';
    }
};

// 7. Función para ir al principio de la página
function irArriba() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
