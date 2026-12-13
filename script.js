// Fallback SVG elegante si alguna imagen externa falla en cargar
    const FALLBACK_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
        <rect width="800" height="450" fill="#ECFDF5"/>
        <circle cx="400" cy="190" r="56" fill="#15803D" opacity="0.15"/>
        <path d="M400 155c-22 0-38 17-38 38 0 24 38 57 38 57s38-33 38-57c0-21-16-38-38-38z" fill="#15803D"/>
        <text x="400" y="295" font-family="sans-serif" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">EcoVecino · Espacio Público Verificado</text>
      </svg>`
    );

    // Catálogo de 8 espacios reales/contextualizados en Lima (2 por categoría)
    const SPACES = [
      {
        id: 'pz-huiracocha',
        name: 'Parque Zonal Huiracocha',
        category: 'Parques Zonales',
        district: 'San Juan de Lurigancho',
        address: 'Av. Próceres de la Independencia cdra. 15, SJL',
        distance: '1.8 km',
        hours: '06:00 AM - 06:00 PM',
        status: 'Abierto',
        statusType: 'open',
        occupancy: 148,
        capacity: 420,
        lastUpdated: 'Hace 6 min · Brigada Zona Este',
        image: 'https://images.unsplash.com/photo-1585938389612-a552a28d6914?auto=format&fit=crop&w=900&q=80',
        keywords: ['correr', 'perro', 'mascota', 'mañana', 'familia', 'laguna', 'picnic', 'caminar', 'trotar', 'parque'],
        directions: 'Acceso peatonal y ciclista por Puerta N° 1 (Av. Próceres) a 2 cuadras de la Estación Los Jardines del Metro.',
        requirements: [
          'DNI físico o digital para control de ingreso vecinal.',
          'Mascotas bienvenidas con correa y bolsas biodegradables.',
          'Calzado deportivo en circuitos de trote.'
        ],
        prohibited: [
          'Envases de vidrio y bebidas alcohólicas.',
          'Parrillas o fogatas fuera de la zona habilitada.',
          'Parlantes de alto volumen que perturben la fauna.'
        ],
        services: [
          { name: 'Baños Públicos', state: 'Operativos' },
          { name: 'Bebederos', state: 'Activos' },
          { name: 'Iluminación', state: '100% LED' },
          { name: 'Serenazgo', state: 'Permanente' }
        ],
        reviews: [
          { author: 'Carlos M.', date: 'Ayer', rating: 5, text: 'Excelente circuito para correr temprano con mi perro, muy limpio y seguro.' },
          { author: 'Valeria R.', date: 'Hace 3 días', rating: 4, text: 'La laguna y las zonas de sombra están muy bien cuidadas para ir en familia.' }
        ]
      },
      {
        id: 'pz-el-olivar',
        name: 'Parque El Olivar',
        category: 'Parques Zonales',
        district: 'San Isidro',
        address: 'Calle La República cdra. 4, San Isidro',
        distance: '2.4 km',
        hours: '06:00 AM - 09:00 PM',
        status: 'Abierto',
        statusType: 'open',
        occupancy: 74,
        capacity: 260,
        lastUpdated: 'Hace 4 min · Patrullaje Ambiental',
        image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=900&q=80',
        keywords: ['leer', 'tranquilo', 'árboles', 'sombra', 'caminar', 'familia', 'naturaleza', 'relajarse', 'aves', 'mañana'],
        directions: 'Ingreso libre por Av. Antero Aspíllaga y Calle La República. Cuenta con estacionamiento de bicicletas.',
        requirements: [
          'Respetar senderos señalizados y áreas de protección de olivos centenarios.',
          'Mantener silencio moderado en zonas de lectura.'
        ],
        prohibited: [
          'Ingreso de bicicletas o scooters circulando dentro de senderos peatonales.',
          'Juegos con pelota o actividades de impacto sobre el césped.',
          'Alimentar a las aves o peces de la laguna.'
        ],
        services: [
          { name: 'Baños Públicos', state: 'Operativos' },
          { name: 'Puntos Hidratación', state: 'Activos' },
          { name: 'Iluminación', state: 'Ornamental' },
          { name: 'Seguridad', state: '24 Horas' }
        ],
        reviews: [
          { author: 'Fernanda T.', date: 'Hoy', rating: 5, text: 'El mejor lugar de Lima para leer tranquilo bajo árboles centenarios.' }
        ]
      },
      {
        id: 'ed-bonilla-miraflores',
        name: 'Complejo Deportivo Municipal Miraflores',
        category: 'Espacios Deportivos',
        district: 'Miraflores',
        address: 'Av. del Ejército 1300, Miraflores',
        distance: '3.1 km',
        hours: '07:00 AM - 10:00 PM',
        status: 'Aforo Alto',
        statusType: 'high',
        occupancy: 94,
        capacity: 110,
        lastUpdated: 'Hace 2 min · Sensor Acceso Deportivo #02',
        image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80',
        keywords: ['fútbol', 'cancha', 'amigos', 'deporte', 'tenis', 'vóley', 'entrenar', 'pelota', 'partido'],
        directions: 'Ubicado frente al malecón de Av. del Ejército. Ciclovía directa en la puerta principal.',
        requirements: [
          'Reserva previa por bloque horario de 2 horas.',
          'Zapatillas de grass sintético (sin toperoles metálicos).',
          'Presentarse 10 minutos antes del inicio del turno.'
        ],
        prohibited: [
          'Toperoles de aluminio o calzado que dañe el césped sintético.',
          'Mascotas dentro de las losas y canchas.',
          'Bebidas energizantes en envase de vidrio.'
        ],
        services: [
          { name: 'Vestuarios', state: 'Abiertos' },
          { name: 'Hidratación', state: 'Operativa' },
          { name: 'Reflectores LED', state: 'Activos' },
          { name: 'Tópico', state: 'Disponible' }
        ],
        reviews: [
          { author: 'Diego S.', date: 'Hace 2 días', rating: 5, text: 'Canchas de fútbol 7 impecables para jugar con amigos por la noche.' }
        ]
      },
      {
        id: 'ed-polideportivo-san-borja',
        name: 'Polideportivo San Borja',
        category: 'Espacios Deportivos',
        district: 'San Borja',
        address: 'Av. Malachowsky 560, San Borja',
        distance: '2.9 km',
        hours: '06:30 AM - 09:30 PM',
        status: 'Mantenimiento',
        statusType: 'maint',
        occupancy: 0,
        capacity: 140,
        lastUpdated: 'Hace 15 min · Mantenimiento de pista atlética',
        image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80',
        keywords: ['atletismo', 'básquet', 'vóley', 'correr', 'pista', 'deporte', 'entrenar'],
        directions: 'Acceso por Av. Malachowsky a 3 cuadras de Av. Aviación.',
        requirements: [
          'Reapertura programada para mañana a las 06:30 AM.',
          'Inscripción vecinal gratuita para uso de pista atlética.'
        ],
        prohibited: [
          'Acceso restringido hoy por pintado de carriles atléticos.',
          'Ingreso de bicicletas o patines sobre el tartán.'
        ],
        services: [
          { name: 'Baños Públicos', state: 'En mejora' },
          { name: 'Hidratación', state: 'Operativa' },
          { name: 'Iluminación', state: 'Activa' },
          { name: 'Control Acceso', state: 'Activo' }
        ],
        reviews: [
          { author: 'Jorge P.', date: 'Hace 5 días', rating: 4, text: 'Muy buena pista atlética; qué bueno que estén renovando la pintura.' }
        ]
      },
      {
        id: 'rc-ciclovia-arequipa',
        name: 'Ciclovía Av. Arequipa',
        category: 'Rutas de Ciclovía',
        district: 'Lince / San Isidro / Miraflores',
        address: 'Berma Central Av. Arequipa (Cdras. 14 a 45)',
        distance: '0.9 km',
        hours: '05:30 AM - 10:30 PM',
        status: 'Abierto',
        statusType: 'open',
        occupancy: 68,
        capacity: 280,
        lastUpdated: 'Hace 3 min · Patrullaje Ciclista',
        image: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=80',
        keywords: ['bici', 'bicicleta', 'ruta', 'segura', 'niños', 'familia', 'ciclovía', 'scooter', 'patines', 'sombra'],
        directions: 'Eje troncal arbolado con estaciones de auxilio mecánico cada 10 cuadras y semáforos ciclistas.',
        requirements: [
          'Casco protector recomendado para adultos y obligatorio para niños.',
          'Luces delantera y trasera en horario nocturno.',
          'Circular por el carril derecho y respetar cruces peatonales.'
        ],
        prohibited: [
          'Motocicletas a combustión o vehículos motorizados.',
          'Circular a más de 20 km/h en tramos familiares.'
        ],
        services: [
          { name: 'Estación Mecánica', state: '4 Activas' },
          { name: 'Bebederos', state: 'Operativos' },
          { name: 'Iluminación', state: '100% LED' },
          { name: 'Fiscalización', state: 'En ruta' }
        ],
        reviews: [
          { author: 'Andrea G.', date: 'Ayer', rating: 5, text: 'Ruta súper segura y sombreada para ir en bici con niños los fines de semana.' }
        ]
      },
      {
        id: 'rc-ciclovia-costa-verde',
        name: 'Ciclovía Costa Verde — Tramo Panorámico',
        category: 'Rutas de Ciclovía',
        district: 'Magdalena / San Isidro / Miraflores',
        address: 'Malecón Costero Costa Verde (Bajada Sucre a Bajada Balta)',
        distance: '3.6 km',
        hours: '05:00 AM - 10:00 PM',
        status: 'Abierto',
        statusType: 'open',
        occupancy: 92,
        capacity: 300,
        lastUpdated: 'Hace 5 min · Estación Mirador',
        image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80',
        keywords: ['bici', 'bicicleta', 'correr', 'mar', 'ruta', 'entrenar', 'mañana', 'ciclovía', 'aire libre'],
        directions: 'Acceso seguro mediante puentes peatonales/ciclistas de Magdalena, San Isidro y Miraflores.',
        requirements: [
          'Casco obligatorio y kit básico de hidratación.',
          'Mantener distancia de seguridad frente a ráfagas de viento costero.'
        ],
        prohibited: [
          'Invasión de la vía vehicular rápida.',
          'Arrojar residuos plásticos hacia el acantilado o playa.'
        ],
        services: [
          { name: 'Baños Públicos', state: 'En malecones' },
          { name: 'Hidratación', state: '2 Puntos' },
          { name: 'Iluminación', state: 'Operativa' },
          { name: 'Serenazgo', state: 'Móvil' }
        ],
        reviews: [
          { author: 'Mateo L.', date: 'Hace 2 días', rating: 5, text: 'Ideal para entrenar fondo en bicicleta o correr frente al mar por la mañana.' }
        ]
      },
      {
        id: 'av-biohuerto-barranco',
        name: 'Biohuerto Comunitario Barranco',
        category: 'Áreas Verdes Comunitarias',
        district: 'Barranco',
        address: 'Jr. Batalla de Junín 340, Barranco',
        distance: '4.1 km',
        hours: '07:30 AM - 06:30 PM',
        status: 'Abierto',
        statusType: 'open',
        occupancy: 18,
        capacity: 65,
        lastUpdated: 'Hace 9 min · Comité Vecinal Agrourbano',
        image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80',
        keywords: ['leer', 'tranquilo', 'plantas', 'biohuerto', 'árboles', 'sombra', 'yoga', 'comunidad', 'aire libre'],
        directions: 'A 4 cuadras de la Plaza Municipal de Barranco. Ingreso peatonal con rampa accesible.',
        requirements: [
          'Caminar exclusivamente por los senderos de piedra.',
          'Inscripción previa para talleres sabatinos de compostaje.'
        ],
        prohibited: [
          'Arrancar hortalizas, flores o semillas sin supervisión.',
          'Juegos con pelota o bicicletas dentro de las camas de cultivo.'
        ],
        services: [
          { name: 'Baño Ecológico', state: 'Operativo' },
          { name: 'Agua de Riego', state: 'Activa' },
          { name: 'Pérgola Lectura', state: 'Disponible' },
          { name: 'Guía Vecinal', state: 'Presente' }
        ],
        reviews: [
          { author: 'Sofía V.', date: 'Hoy', rating: 5, text: 'Un oasis silencioso con pérgolas de madera perfectas para leer o meditar.' }
        ]
      },
      {
        id: 'av-jardin-jesus-maria',
        name: 'Jardín Vecinal Jesús María',
        category: 'Áreas Verdes Comunitarias',
        district: 'Jesús María',
        address: 'Av. Salaverry cdra. 18 (Zona Jardín Botánico Vecinal)',
        distance: '1.5 km',
        hours: '06:30 AM - 08:30 PM',
        status: 'Abierto',
        statusType: 'open',
        occupancy: 34,
        capacity: 100,
        lastUpdated: 'Hace 7 min · Junta Vecinal Sector 4',
        image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=80',
        keywords: ['perro', 'mascota', 'leer', 'tranquilo', 'árboles', 'sombra', 'caminar', 'familia', 'mañana'],
        directions: 'Frente a la berma arbolada de Av. Salaverry, con acceso directo desde la ciclovía.',
        requirements: [
          'Mascotas con correa en zona de jardín; área canina cercada disponible.',
          'Separar residuos en los contenedores de reciclaje.'
        ],
        prohibited: [
          'Dejar excretas de mascotas sin recoger.',
          'Uso de equipos de sonido amplificados.'
        ],
        services: [
          { name: 'Baños Públicos', state: 'Operativos' },
          { name: 'Bebedero Canino', state: 'Activo' },
          { name: 'Iluminación', state: '100% LED' },
          { name: 'Serenazgo', state: 'Permanente' }
        ],
        reviews: [
          { author: 'Rodrigo C.', date: 'Ayer', rating: 5, text: 'Muy tranquilo para pasear con mi perro por la mañana y descansar bajo los árboles.' }
        ]
      }
    ];

    // Estado de la aplicación
    let state = {
      category: 'Todos',
      searchQuery: '',
      openNowOnly: false,
      aiRecommendedIds: null,
      activeModalSpaceId: null,
      selectedRating: 5
    };

    // Inicialización
    document.addEventListener('DOMContentLoaded', () => {
      renderCatalog();
      setMinVisitDate();
      initReservationModule();
      // Iniciar mostrando directamente la Pantalla de Reserva solicitada o permitir alternar
      const urlHash = window.location.hash;
      if (urlHash === '#explorar') {
        switchMainView('explorar');
      } else {
        switchMainView('reservar');
      }
    });

    function setMinVisitDate() {
      const dateInput = document.getElementById('visit-date');
      if (!dateInput) return;
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      dateInput.value = today;
    }

    // -----------------------------------------------------------------------
    // NAVEGACIÓN ENTRE VISTAS PRINCIPALES (EXPLORADOR VS RESERVA POR SECCIONES)
    // -----------------------------------------------------------------------
    function switchMainView(viewName, preselectSpaceId = null) {
      const viewExplorar = document.getElementById('view-explorar');
      const viewReservar = document.getElementById('view-reservar');
      const btnExplorar = document.getElementById('menu-btn-explorar');
      const btnReservar = document.getElementById('menu-btn-reservar');

      if (viewExplorar) {
        viewExplorar.classList.toggle('active', viewName === 'explorar');
        viewExplorar.style.display = viewName === 'explorar' ? 'block' : 'none';
      }
      if (viewReservar) {
        viewReservar.classList.toggle('active', viewName === 'reservar');
        viewReservar.style.display = viewName === 'reservar' ? 'block' : 'none';
      }

      if (btnExplorar) btnExplorar.classList.toggle('active', viewName === 'explorar');
      if (btnReservar) btnReservar.classList.toggle('active', viewName === 'reservar');

      if (viewName === 'reservar') {
        const workspace = document.getElementById('reservation-workspace');
        const receipt = document.getElementById('confirmation-receipt-card');
        if (workspace) workspace.style.display = 'grid';
        if (receipt) receipt.classList.remove('visible');
        if (preselectSpaceId) {
          const selectEl = document.getElementById('res-space-select');
          if (selectEl) {
            selectEl.value = preselectSpaceId;
            onResSpaceChange();
          }
        }
        updateLiveSidebar();
        goToResStep(1);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // -----------------------------------------------------------------------
    // MÓDULO DE RESERVAS POR SECCIONES + DICTADO POR VOZ
    // -----------------------------------------------------------------------
    let currentResStep = 1;
    let speechRecognitionInstance = null;
    let isRecordingVoice = false;
    let demoVoiceIndex = 0;

    const DEMO_VOICE_SAMPLES = [
      'Me llamo María Fernanda López Quispe, DNI 45892310, teléfono 987654321, correo maria.lopez@correo.pe, quiero reservar Parque El Olivar para mañana en la mañana con 4 personas para caminata matutina',
      'A nombre de Carlos Alberto Mendoza Ruiz, DNI 71204589, teléfono 945123876, correo carlos.mendoza@vecinos.pe, reservar Complejo Deportivo Municipal Miraflores para pasado mañana en la tarde con 10 personas para entrenamiento familiar de fútbol',
      'Soy Lucía Elena Paredes Torres, DNI 40981234, teléfono 912345678, correo lucia.paredes@correo.pe, quiero reservar Ciclovía Av. Arequipa para mañana en la mañana con 3 personas para paseo en bicicleta'
    ];

    function initReservationModule() {
      const selectEl = document.getElementById('res-space-select');
      const resDateEl = document.getElementById('res-date-input');
      if (!selectEl || !resDateEl) return;

      selectEl.innerHTML = SPACES.map(s =>
        `<option value="${s.id}">${s.name} — ${s.district} (${s.status})</option>`
      ).join('');

      const today = new Date().toISOString().split('T')[0];
      resDateEl.min = today;
      resDateEl.value = today;
      onResSpaceChange();
      updateLiveSidebar();
    }

    function updateLiveSidebar() {
      const selectEl = document.getElementById('res-space-select');
      if (!selectEl) return;
      const space = SPACES.find(s => s.id === selectEl.value);
      const dateVal = document.getElementById('res-date-input').value || 'Por definir';
      const slotVal = document.getElementById('res-slot-select').value;
      const guestsVal = document.getElementById('res-guests-input').value;
      const fullName = document.getElementById('res-fullname').value.trim();
      const dni = document.getElementById('res-dni').value.trim();
      const phone = document.getElementById('res-phone').value.trim();

      document.getElementById('sb-space').textContent = space ? `${space.name} (${space.district})` : '—';
      document.getElementById('sb-datetime').textContent = `${dateVal} · ${slotVal}`;
      document.getElementById('sb-guests').textContent = guestsVal ? `${guestsVal} persona(s)` : 'Por definir';
      document.getElementById('sb-fullname').textContent = fullName || 'Pendiente de ingreso';
      document.getElementById('sb-contact').textContent = (dni || phone) ? `DNI: ${dni || '—'} | Tel: ${phone || '—'}` : '—';
    }

    function onResSpaceChange() {
      const spaceId = document.getElementById('res-space-select').value;
      const dateVal = document.getElementById('res-date-input').value;
      const space = SPACES.find(s => s.id === spaceId);
      const alertBox = document.getElementById('res-step1-alert');
      const today = new Date().toISOString().split('T')[0];

      if (!space || !alertBox) return;

      if (space.statusType === 'maint' && dateVal === today) {
        alertBox.innerHTML = `<div class="alert-box alert-red">⚠️ <strong>Prevención de errores:</strong> "${space.name}" se encuentra en mantenimiento hoy. Elige una fecha futura (mañana o posterior) o selecciona otro espacio operativo como <em>Complejo Deportivo Municipal Miraflores</em>.</div>`;
      } else if (space.statusType === 'high') {
        alertBox.innerHTML = `<div class="alert-box alert-amber">⚠️ <strong>Alta demanda:</strong> "${space.name}" presenta aforo alto. Te recomendamos confirmar tu turno horario con anticipación.</div>`;
      } else {
        alertBox.innerHTML = `<div class="alert-box alert-green">✓ <strong>Espacio disponible:</strong> "${space.name}" (${space.hours}) acepta reservas para la fecha seleccionada.</div>`;
      }
      updateLiveSidebar();
    }

    function goToResStep(stepNum) {
      currentResStep = stepNum;
      [1, 2, 3].forEach(num => {
        const section = document.getElementById(`res-step-${num}`);
        const pill = document.getElementById(`res-pill-${num}`);
        if (section) section.classList.toggle('active', num === stepNum);
        if (pill) {
          pill.classList.remove('active', 'completed');
          if (num === stepNum) pill.classList.add('active');
          else if (num < stepNum) pill.classList.add('completed');
        }
      });

      if (stepNum === 3) {
        populateReviewPreview();
      }
    }

    function validateAndGoStep(targetStep) {
      const today = new Date().toISOString().split('T')[0];

      if (targetStep >= 2) {
        const spaceId = document.getElementById('res-space-select').value;
        const dateVal = document.getElementById('res-date-input').value;
        const guestsVal = parseInt(document.getElementById('res-guests-input').value, 10);
        const space = SPACES.find(s => s.id === spaceId);
        const alert1 = document.getElementById('res-step1-alert');

        if (!dateVal || dateVal < today) {
          alert1.innerHTML = `<div class="alert-box alert-red">⚠️ Selecciona una fecha válida (hoy o una fecha futura).</div>`;
          return;
        }
        if (space && space.statusType === 'maint' && dateVal === today) {
          alert1.innerHTML = `<div class="alert-box alert-red">⚠️ No es posible reservar "${space.name}" para hoy porque está en mantenimiento. Selecciona mañana u otra fecha.</div>`;
          return;
        }
        if (isNaN(guestsVal) || guestsVal < 1 || guestsVal > 25) {
          alert1.innerHTML = `<div class="alert-box alert-amber">⚠️ Ingresa una cantidad válida de asistentes (entre 1 y 25 personas).</div>`;
          document.getElementById('res-guests-input').focus();
          return;
        }
      }

      if (targetStep === 3) {
        const fullName = document.getElementById('res-fullname').value.trim();
        const dni = document.getElementById('res-dni').value.trim();
        const phone = document.getElementById('res-phone').value.trim();
        const email = document.getElementById('res-email').value.trim();
        const alert2 = document.getElementById('res-step2-alert');

        if (fullName.length < 4) {
          alert2.innerHTML = `<div class="alert-box alert-amber">⚠️ Ingresa tu nombre completo y apellidos (ejemplo: María Fernanda López Quispe).</div>`;
          document.getElementById('res-fullname').focus();
          return;
        }
        if (!/^\d{8}$/.test(dni)) {
          alert2.innerHTML = `<div class="alert-box alert-amber">⚠️ El DNI debe contener exactamente 8 dígitos numéricos (ejemplo: 45892310).</div>`;
          document.getElementById('res-dni').focus();
          return;
        }
        if (!email.includes('@') || !email.includes('.')) {
          alert2.innerHTML = `<div class="alert-box alert-amber">⚠️ Ingresa un correo electrónico válido (ejemplo: maria.lopez@correo.pe).</div>`;
          document.getElementById('res-email').focus();
          return;
        }
        if (phone.replace(/\s+/g, '').length < 9) {
          alert2.innerHTML = `<div class="alert-box alert-amber">⚠️ Ingresa un número celular válido de 9 dígitos (ejemplo: 987 654 321).</div>`;
          document.getElementById('res-phone').focus();
          return;
        }
        alert2.innerHTML = '';
      }

      goToResStep(targetStep);
    }

    function populateReviewPreview() {
      const spaceId = document.getElementById('res-space-select').value;
      const space = SPACES.find(s => s.id === spaceId);
      const dateVal = document.getElementById('res-date-input').value;
      const slotVal = document.getElementById('res-slot-select').value;
      const guestsVal = document.getElementById('res-guests-input').value || '1';

      document.getElementById('prev-space-name').textContent = space ? space.name : '—';
      document.getElementById('prev-space-addr').textContent = space ? `${space.district} (${space.address})` : '—';
      document.getElementById('prev-date').textContent = dateVal;
      document.getElementById('prev-slot').textContent = slotVal;
      document.getElementById('prev-guests').textContent = `${guestsVal} persona(s)`;

      document.getElementById('prev-fullname').textContent = document.getElementById('res-fullname').value.trim();
      document.getElementById('prev-dni').textContent = document.getElementById('res-dni').value.trim();
      document.getElementById('prev-phone').textContent = document.getElementById('res-phone').value.trim();
      document.getElementById('prev-email').textContent = document.getElementById('res-email').value.trim();
      document.getElementById('prev-notes').textContent = document.getElementById('res-notes').value.trim() || 'Visita recreativa general';
    }

    function confirmOfficialReservation() {
      const spaceId = document.getElementById('res-space-select').value;
      const space = SPACES.find(s => s.id === spaceId);
      const dateVal = document.getElementById('res-date-input').value;
      const slotVal = document.getElementById('res-slot-select').value;
      const guestsVal = document.getElementById('res-guests-input').value || '1';
      const fullName = document.getElementById('res-fullname').value.trim();
      const dni = document.getElementById('res-dni').value.trim();
      const phone = document.getElementById('res-phone').value.trim();
      const email = document.getElementById('res-email').value.trim();
      const notes = document.getElementById('res-notes').value.trim() || 'Visita recreativa general';

      const code = `ECO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const nowStr = new Date().toLocaleString('es-PE', { dateStyle: 'medium', timeStyle: 'short' });

      document.getElementById('receipt-code').textContent = code;
      document.getElementById('rec-space').textContent = space.name;
      document.getElementById('rec-category').textContent = space.category;
      document.getElementById('rec-address').textContent = `${space.address} (${space.district})`;
      document.getElementById('rec-date').textContent = dateVal;
      document.getElementById('rec-slot').textContent = slotVal;
      document.getElementById('rec-guests').textContent = `${guestsVal} persona(s)`;

      document.getElementById('rec-fullname').textContent = fullName;
      document.getElementById('rec-dni').textContent = dni;
      document.getElementById('rec-phone').textContent = phone;
      document.getElementById('rec-email').textContent = email;
      document.getElementById('rec-notes').textContent = notes;
      document.getElementById('rec-timestamp').textContent = nowStr;

      document.getElementById('reservation-workspace').style.display = 'none';
      document.getElementById('confirmation-receipt-card').classList.add('visible');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`¡Reserva ${code} confirmada para ${space.name}!`);
    }

    function startNewReservation() {
      document.getElementById('confirmation-receipt-card').classList.remove('visible');
      document.getElementById('reservation-workspace').style.display = 'grid';
      document.querySelectorAll('.res-input').forEach(el => el.classList.remove('voice-filled'));
      updateLiveSidebar();
      goToResStep(1);
    }

    function copyReceiptSummary() {
      const code = document.getElementById('receipt-code').textContent;
      const space = document.getElementById('rec-space').textContent;
      const date = document.getElementById('rec-date').textContent;
      const slot = document.getElementById('rec-slot').textContent;
      const person = document.getElementById('rec-fullname').textContent;
      const dni = document.getElementById('rec-dni').textContent;

      const summaryText = `COMPROBANTE ECOVECINO (${code})\nTitular: ${person} (DNI: ${dni})\nLugar: ${space}\nFecha y Horario: ${date} | ${slot}`;
      const temp = document.createElement('textarea');
      temp.value = summaryText;
      document.body.appendChild(temp);
      temp.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(temp);
      showToast('Resumen de reserva copiado al portapapeles.');
    }

    // -----------------------------------------------------------------------
    // DICTADO POR VOZ EN ESPAÑOL (WEB SPEECH API + SIMULADOR)
    // -----------------------------------------------------------------------
    function toggleVoiceDictation() {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const transcriptBox = document.getElementById('voice-transcript-box');

      if (!SpeechRecognition) {
        transcriptBox.innerHTML = `<strong>Aviso del navegador:</strong> El reconocimiento de voz nativo no está disponible en este entorno. Usa el botón <strong>"Simular dictado de ejemplo"</strong> para probar el autocompletado inteligente.`;
        showToast('Usa "Simular dictado de ejemplo" en este navegador.');
        return;
      }

      if (isRecordingVoice && speechRecognitionInstance) {
        speechRecognitionInstance.stop();
        return;
      }

      speechRecognitionInstance = new SpeechRecognition();
      speechRecognitionInstance.lang = 'es-PE';
      speechRecognitionInstance.interimResults = true;
      speechRecognitionInstance.continuous = false;

      speechRecognitionInstance.onstart = () => {
        isRecordingVoice = true;
        document.getElementById('voice-mic-circle').classList.add('recording');
        document.getElementById('btn-start-voice').classList.add('recording');
        document.getElementById('btn-voice-label').textContent = 'Escuchando... (Detener)';
        transcriptBox.innerHTML = `<strong>🎙️ Escuchando ahora:</strong> Habla claramente indicando tu nombre, DNI, teléfono, espacio y fecha...`;
      };

      speechRecognitionInstance.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        transcriptBox.innerHTML = `<strong>Texto detectado:</strong> "${escapeHtml(transcript)}"`;
        if (event.results[event.results.length - 1].isFinal) {
          applyVoiceTranscriptToForm(transcript);
        }
      };

      speechRecognitionInstance.onerror = () => {
        transcriptBox.innerHTML = `<strong>No se pudo acceder al micrófono:</strong> Verifica los permisos o haz clic en <strong>"Simular dictado de ejemplo"</strong>.`;
      };

      speechRecognitionInstance.onend = () => {
        isRecordingVoice = false;
        document.getElementById('voice-mic-circle').classList.remove('recording');
        document.getElementById('btn-start-voice').classList.remove('recording');
        document.getElementById('btn-voice-label').textContent = 'Dictar datos por voz';
      };

      speechRecognitionInstance.start();
    }

    function simulateVoiceDictation() {
      const sampleSpeech = DEMO_VOICE_SAMPLES[demoVoiceIndex % DEMO_VOICE_SAMPLES.length];
      demoVoiceIndex++;
      document.getElementById('voice-transcript-box').innerHTML = `<strong>🎙️ Dictado de demostración procesado:</strong> "${sampleSpeech}"`;
      applyVoiceTranscriptToForm(sampleSpeech);
    }

    function applyVoiceTranscriptToForm(rawText) {
      const text = rawText.toLowerCase();
      let detectedCount = 0;

      // 1. Detectar Espacio Público
      const matchedSpace = SPACES.find(s =>
        text.includes(s.name.toLowerCase()) ||
        (text.includes('huiracocha') && s.id === 'pz-huiracocha') ||
        (text.includes('olivar') && s.id === 'pz-el-olivar') ||
        (text.includes('miraflores') && s.id === 'ed-bonilla-miraflores') ||
        (text.includes('san borja') && s.id === 'ed-polideportivo-san-borja') ||
        (text.includes('arequipa') && s.id === 'rc-ciclovia-arequipa') ||
        (text.includes('costa verde') && s.id === 'rc-ciclovia-costa-verde') ||
        (text.includes('barranco') && s.id === 'av-biohuerto-barranco') ||
        (text.includes('jesús maría') && s.id === 'av-jardin-jesus-maria')
      );
      if (matchedSpace) {
        const sel = document.getElementById('res-space-select');
        sel.value = matchedSpace.id;
        sel.classList.add('voice-filled');
        onResSpaceChange();
        detectedCount++;
      }

      // 2. Detectar Fecha ("mañana", "pasado mañana", "hoy" o día específico)
      const dateInput = document.getElementById('res-date-input');
      if (text.includes('pasado mañana')) {
        const d = new Date();
        d.setDate(d.getDate() + 2);
        dateInput.value = d.toISOString().split('T')[0];
        dateInput.classList.add('voice-filled');
        onResSpaceChange();
        detectedCount++;
      } else if (text.includes('mañana')) {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        dateInput.value = d.toISOString().split('T')[0];
        dateInput.classList.add('voice-filled');
        onResSpaceChange();
        detectedCount++;
      } else if (text.includes('hoy')) {
        const d = new Date();
        dateInput.value = d.toISOString().split('T')[0];
        dateInput.classList.add('voice-filled');
        onResSpaceChange();
        detectedCount++;
      }

      // 3. Detectar Turno Horario
      const slotSelect = document.getElementById('res-slot-select');
      if (text.includes('tarde')) {
        slotSelect.value = '03:00 PM - 05:00 PM';
        slotSelect.classList.add('voice-filled');
        detectedCount++;
      } else if (text.includes('noche') || text.includes('vespertino')) {
        slotSelect.value = '06:00 PM - 08:00 PM';
        slotSelect.classList.add('voice-filled');
        detectedCount++;
      } else if (text.includes('en la mañana') || text.includes('temprano')) {
        slotSelect.value = '07:00 AM - 09:00 AM';
        slotSelect.classList.add('voice-filled');
        detectedCount++;
      }

      // 4. Detectar Número de Personas
      const guestsMatch = text.match(/(\d+)\s*(personas|amigos|familiares|asistentes)/);
      if (guestsMatch) {
        const gInput = document.getElementById('res-guests-input');
        gInput.value = Math.min(25, Math.max(1, parseInt(guestsMatch[1], 10)));
        gInput.classList.add('voice-filled');
        detectedCount++;
      }

      // 5. Detectar Nombre ("soy ...", "me llamo ..." o "a nombre de ...")
      const nameMatch = rawText.match(/(?:soy|me llamo|mi nombre es|a nombre de)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ\s]{4,45}?)(?:,|\.|dni|teléfono|celular|correo|quiero|para|$)/i);
      if (nameMatch && nameMatch[1]) {
        const nInput = document.getElementById('res-fullname');
        nInput.value = nameMatch[1].trim();
        nInput.classList.add('voice-filled');
        detectedCount++;
      }

      // 6. Detectar DNI (8 dígitos)
      const dniMatch = rawText.replace(/\s+/g, '').match(/(?:dni|documento)(\d{8})/i) || rawText.match(/\b(\d{8})\b/);
      if (dniMatch && dniMatch[1]) {
        const dInput = document.getElementById('res-dni');
        dInput.value = dniMatch[1];
        dInput.classList.add('voice-filled');
        detectedCount++;
      }

      // 7. Detectar Teléfono (9 dígitos empezando por 9)
      const phoneMatch = rawText.replace(/\s+/g, '').match(/(9\d{8})/);
      if (phoneMatch && phoneMatch[1]) {
        const pInput = document.getElementById('res-phone');
        pInput.value = phoneMatch[1];
        pInput.classList.add('voice-filled');
        detectedCount++;
      }

      // 8. Detectar Correo
      const emailMatch = rawText.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/);
      if (emailMatch && emailMatch[1]) {
        const eInput = document.getElementById('res-email');
        eInput.value = emailMatch[1];
        eInput.classList.add('voice-filled');
        detectedCount++;
      }

      // 9. Detectar Actividad
      const actMatch = rawText.match(/para\s+(caminata[^,.]*|entrenamiento[^,.]*|paseo[^,.]*|partido[^,.]*|correr[^,.]*|bicicleta[^,.]*|leer[^,.]*)/i);
      if (actMatch && actMatch[1]) {
        const notesInput = document.getElementById('res-notes');
        notesInput.value = actMatch[1].trim();
        notesInput.classList.add('voice-filled');
      }

      updateLiveSidebar();
      showToast(`Se autocompletaron ${detectedCount} campos mediante voz. Revisa las secciones 1, 2 y 3.`);
    }

    // -----------------------------------------------------------------------
    // FILTRADO Y BÚSQUEDA
    // -----------------------------------------------------------------------
    function selectCategory(cat) {
      state.category = cat;
      state.aiRecommendedIds = null;
      document.getElementById('ai-result-box').classList.remove('visible');

      document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === cat);
      });
      renderCatalog();
    }

    function handleSearchInput() {
      const val = document.getElementById('search-input').value;
      state.searchQuery = val.trim().toLowerCase();
      document.getElementById('clear-search-btn').classList.toggle('visible', val.length > 0);
      renderCatalog();
    }

    function clearSearchInput() {
      document.getElementById('search-input').value = '';
      state.searchQuery = '';
      document.getElementById('clear-search-btn').classList.remove('visible');
      renderCatalog();
    }

    function toggleOpenNowFilter() {
      state.openNowOnly = !state.openNowOnly;
      document.getElementById('open-now-btn').classList.toggle('active', state.openNowOnly);
      renderCatalog();
    }

    function resetAllFilters() {
      state.category = 'Todos';
      state.searchQuery = '';
      state.openNowOnly = false;
      state.aiRecommendedIds = null;

      document.getElementById('search-input').value = '';
      document.getElementById('clear-search-btn').classList.remove('visible');
      document.getElementById('open-now-btn').classList.remove('active');
      document.getElementById('ai-query-input').value = '';
      document.getElementById('ai-result-box').classList.remove('visible');

      document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === 'Todos');
      });

      renderCatalog();
      scrollToExplorer();
    }

    function scrollToExplorer() {
      document.getElementById('explorer-anchor').scrollIntoView({ behavior: 'smooth' });
    }

    // -----------------------------------------------------------------------
    // MOTOR INTELIGENTE: ASISTENTE VECINAL IA
    // -----------------------------------------------------------------------
    function useAiChip(phrase) {
      document.getElementById('ai-query-input').value = phrase;
      runAiRecommender();
    }

    function runAiRecommender() {
      const rawQuery = document.getElementById('ai-query-input').value.trim();
      if (!rawQuery) {
        showToast('Escribe qué actividad planeas realizar para recomendarte un espacio.');
        return;
      }

      const btn = document.getElementById('ai-submit-btn');
      const originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = 'Analizando aforo y reglas...';

      // Breve retroalimentación visual del estado del sistema (Principio UX #3)
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
        processAiRecommendations(rawQuery);
      }, 320);
    }

    function processAiRecommendations(rawQuery) {
      const normalized = rawQuery.toLowerCase();
      const tokens = normalized.split(/[\s,.;:!?]+/).filter(t => t.length > 2);

      const scoredSpaces = SPACES.map(space => {
        let score = 0;
        const matchedKeywords = [];
        const fullText = `${space.name} ${space.category} ${space.district} ${space.keywords.join(' ')}`.toLowerCase();

        tokens.forEach(token => {
          space.keywords.forEach(kw => {
            if (kw.includes(token) || token.includes(kw)) {
              score += 4;
              if (!matchedKeywords.includes(kw)) matchedKeywords.push(kw);
            }
          });
          if (fullText.includes(token)) {
            score += 2;
          }
        });

        // Penalización si está en mantenimiento (Prevención de errores)
        if (space.statusType === 'maint') score -= 5;
        if (space.statusType === 'open') score += 2;

        return { space, score, matchedKeywords };
      })
      .filter(item => item.score > 2)
      .sort((a, b) => b.score - a.score);

      const resultBox = document.getElementById('ai-result-box');
      const explanationEl = document.getElementById('ai-explanation-text');
      const recListEl = document.getElementById('ai-rec-list');

      resultBox.classList.add('visible');
      recListEl.innerHTML = '';

      if (scoredSpaces.length === 0) {
        state.aiRecommendedIds = null;
        explanationEl.innerHTML = `No hallamos coincidencias exactas para <strong>"${escapeHtml(rawQuery)}"</strong>, pero aquí tienes los espacios abiertos con menor aforo ahora mismo:`;
        renderCatalog();
        return;
      }

      const top3 = scoredSpaces.slice(0, 3);
      state.aiRecommendedIds = top3.map(item => item.space.id);

      explanationEl.innerHTML = `Encontramos <strong>${top3.length} opciones ideales</strong> para <em>"${escapeHtml(rawQuery)}"</em>, priorizando disponibilidad en tiempo real y compatibilidad de actividades:`;

      top3.forEach(({ space, matchedKeywords }) => {
        const occPct = Math.round((space.occupancy / space.capacity) * 100);
        const reason = matchedKeywords.length > 0
          ? `Coincide con: ${matchedKeywords.slice(0, 3).join(', ')} · Aforo ${occPct}%`
          : `Estado ${space.status} · Aforo ${occPct}%`;

        const card = document.createElement('div');
        card.className = 'ai-rec-card';
        card.innerHTML = `
          <div>
            <strong>${space.name}</strong>
            <span class="ai-rec-reason">${reason}</span>
          </div>
          <button class="ai-rec-action" onclick="openSpaceModal('${space.id}', 'antes')">Ver ficha y planificar →</button>
        `;
        recListEl.appendChild(card);
      });

      renderCatalog();
    }

    function clearAiRecommendation() {
      state.aiRecommendedIds = null;
      document.getElementById('ai-query-input').value = '';
      document.getElementById('ai-result-box').classList.remove('visible');
      renderCatalog();
    }

    // -----------------------------------------------------------------------
    // RENDERIZADO DEL CATÁLOGO DE ESPACIOS
    // -----------------------------------------------------------------------
    function renderCatalog() {
      const grid = document.getElementById('spaces-grid');

      const filtered = SPACES.filter(space => {
        if (state.aiRecommendedIds && !state.aiRecommendedIds.includes(space.id)) return false;
        if (state.category !== 'Todos' && space.category !== state.category) return false;
        if (state.openNowOnly && space.statusType === 'maint') return false;
        if (state.searchQuery) {
          const haystack = `${space.name} ${space.district} ${space.category} ${space.keywords.join(' ')}`.toLowerCase();
          if (!haystack.includes(state.searchQuery)) return false;
        }
        return true;
      });

      document.getElementById('catalog-count').textContent = filtered.length;

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column:1/-1; background:var(--bg-surface); border:1.5px dashed var(--border-light); border-radius:var(--radius-lg); padding:40px 20px; text-align:center;">
            <strong style="font-size:16px; display:block; margin-bottom:6px;">No encontramos espacios con esos filtros</strong>
            <p style="font-size:13px; color:var(--ink-muted); margin-bottom:16px;">Prueba con otra palabra clave o restablece los filtros activos.</p>
            <button class="btn-primary-green" onclick="resetAllFilters()">Ver todos los espacios públicos</button>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(space => {
        const occPct = Math.min(100, Math.round((space.occupancy / space.capacity) * 100));
        let statusClass = 'status-open';
        let barClass = '';
        if (space.statusType === 'high') {
          statusClass = 'status-high';
          barClass = 'amber';
        } else if (space.statusType === 'maint') {
          statusClass = 'status-maint';
          barClass = 'red';
        }

        return `
          <article class="space-card">
            <div>
              <div class="card-media">
                <img src="${space.image}" alt="${space.name}" onerror="this.onerror=null; this.src='${FALLBACK_SVG}'" />
                <span class="card-cat-badge">${space.category}</span>
                <span class="card-status-badge ${statusClass}">● ${space.status}</span>
                <div class="verified-strip">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                  Verificado · ${space.lastUpdated}
                </div>
              </div>

              <div class="card-body">
                <div class="card-district">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  ${space.district} · a ${space.distance}
                </div>
                <h3 class="card-title">${space.name}</h3>
                <div class="card-meta-row">
                  <span class="card-meta-item">🕒 ${space.hours}</span>
                </div>

                <div class="occupancy-box">
                  <div class="occupancy-labels">
                    <span>Aforo actual: ${space.occupancy}/${space.capacity}</span>
                    <span>${occPct}%</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${barClass}" style="width:${occPct}%;"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card-footer">
              <button class="btn-card-secondary" onclick="openSpaceModal('${space.id}', 'durante')">Aforo y Reglas</button>
              <button class="btn-card-primary" onclick="switchMainView('reservar', '${space.id}')">Reservar este espacio</button>
            </div>
          </article>
        `;
      }).join('');
    }

    // -----------------------------------------------------------------------
    // MODAL DE EXPERIENCIA ANTES / DURANTE / DESPUÉS
    // -----------------------------------------------------------------------
    function openSpaceModal(spaceId, defaultTab = 'antes') {
      const space = SPACES.find(s => s.id === spaceId);
      if (!space) return;

      state.activeModalSpaceId = spaceId;

      const heroImg = document.getElementById('modal-hero-img');
      heroImg.src = space.image;
      heroImg.alt = space.name;
      heroImg.onerror = () => { heroImg.src = FALLBACK_SVG; };

      document.getElementById('modal-space-title').textContent = space.name;
      document.getElementById('modal-hero-sub').innerHTML = `
        <span>📍 ${space.address}</span>
        <span>🕒 ${space.hours}</span>
        <span>✓ ${space.lastUpdated}</span>
      `;

      let badgeStyle = 'background:var(--green-forest); color:#fff;';
      if (space.statusType === 'high') badgeStyle = 'background:#F59E0B; color:#0F172A;';
      if (space.statusType === 'maint') badgeStyle = 'background:#DC2626; color:#fff;';

      document.getElementById('modal-hero-badges').innerHTML = `
        <span style="background:rgba(255,255,255,0.18); padding:4px 10px; border-radius:6px; font-size:11px; font-weight:700;">${space.category}</span>
        <span style="${badgeStyle} padding:4px 10px; border-radius:6px; font-size:11px; font-weight:800;">● ${space.status}</span>
      `;

      // Alerta preventiva según estado
      const warnContainer = document.getElementById('modal-status-warning');
      if (space.statusType === 'maint') {
        warnContainer.innerHTML = `<div class="alert-box alert-red">⚠️ <strong>Aviso de Prevención:</strong> Este espacio se encuentra cerrado hoy por mantenimiento. Puedes planificar tu visita para fechas posteriores.</div>`;
      } else if (space.statusType === 'high') {
        warnContainer.innerHTML = `<div class="alert-box alert-amber">⚠️ <strong>Aforo Alto:</strong> Este espacio supera el 80% de ocupación. Te recomendamos reservar un turno horario antes de asistir.</div>`;
      } else {
        warnContainer.innerHTML = '';
      }

      // Pestaña 1: Antes
      document.getElementById('modal-req-list').innerHTML = space.requirements.map(r => `<li><strong style="color:var(--green-forest);">✓</strong> <span>${r}</span></li>`).join('');
      document.getElementById('modal-proh-list').innerHTML = space.prohibited.map(p => `<li><strong style="color:var(--red-text);">✕</strong> <span>${p}</span></li>`).join('');
      document.getElementById('modal-directions').textContent = space.directions;
      document.getElementById('visit-form-feedback').innerHTML = '';

      // Pestaña 2: Durante
      const occPct = Math.min(100, Math.round((space.occupancy / space.capacity) * 100));
      document.getElementById('modal-live-occ-label').textContent = `${space.occupancy} de ${space.capacity} personas (${occPct}%)`;
      const occBar = document.getElementById('modal-live-occ-bar');
      occBar.style.width = `${occPct}%`;
      occBar.className = `progress-fill ${space.statusType === 'high' ? 'amber' : space.statusType === 'maint' ? 'red' : ''}`;
      document.getElementById('modal-last-sync').textContent = `Última sincronización verificada: ${space.lastUpdated}`;

      document.getElementById('modal-services-grid').innerHTML = space.services.map(srv => `
        <div class="service-tile">
          <div style="font-size:18px;">🛡️</div>
          <div class="srv-name">${srv.name}</div>
          <div class="srv-state">${srv.state}</div>
        </div>
      `).join('');

      document.getElementById('modal-map-coords').textContent = `${space.address} · Acceso principal señalizado`;

      // Pestaña 3: Después
      renderSpaceReviews(space);

      switchModalTab(defaultTab);
      document.getElementById('space-modal').classList.add('open');
    }

    function closeSpaceModal() {
      document.getElementById('space-modal').classList.remove('open');
    }

    function switchModalTab(tabName) {
      document.querySelectorAll('.modal-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
      });
      document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.toggle('active', pane.id === `pane-${tabName}`);
      });
    }

    function submitVisitPlan() {
      const space = SPACES.find(s => s.id === state.activeModalSpaceId);
      const dateVal = document.getElementById('visit-date').value;
      const slotVal = document.getElementById('visit-slot').value;
      const nameVal = document.getElementById('visit-name').value.trim();
      const feedbackEl = document.getElementById('visit-form-feedback');

      const todayStr = new Date().toISOString().split('T')[0];

      if (!dateVal || dateVal < todayStr) {
        feedbackEl.innerHTML = `<div class="alert-box alert-red">⚠️ Selecciona una fecha válida (hoy o posterior).</div>`;
        return;
      }
      if (space.statusType === 'maint' && dateVal === todayStr) {
        feedbackEl.innerHTML = `<div class="alert-box alert-red">⚠️ El espacio está en mantenimiento hoy. Elige mañana u otra fecha disponible.</div>`;
        return;
      }
      if (nameVal.length < 3) {
        feedbackEl.innerHTML = `<div class="alert-box alert-amber">⚠️ Ingresa tu nombre completo para generar el pase vecinal.</div>`;
        return;
      }

      const code = `ECO-${Math.floor(1000 + Math.random() * 9000)}`;
      feedbackEl.innerHTML = `
        <div class="alert-box alert-green">
          ✅ <strong>Visita registrada (${code}):</strong> ${escapeHtml(nameVal)} · ${dateVal} (${slotVal}) en <strong>${space.name}</strong>.
        </div>
      `;
      showToast(`Pase vecinal ${code} confirmado para ${space.name}.`);
    }

    function shareCurrentSpace() {
      const space = SPACES.find(s => s.id === state.activeModalSpaceId);
      if (!space) return;
      const text = `EcoVecino — ${space.name} (${space.district}) | Estado: ${space.status} | Aforo: ${space.occupancy}/${space.capacity} | Dirección: ${space.address}`;
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(temp);
      showToast(`Ficha de "${space.name}" copiada para compartir.`);
    }

    // -----------------------------------------------------------------------
    // RESEÑAS Y REPORTE POST-VISITA (DESPUÉS)
    // -----------------------------------------------------------------------
    function setRating(val) {
      state.selectedRating = val;
      document.querySelectorAll('#modal-star-row .star-btn').forEach((btn, idx) => {
        btn.classList.toggle('selected', idx < val);
      });
    }

    function submitPostVisitReport() {
      const space = SPACES.find(s => s.id === state.activeModalSpaceId);
      const type = document.getElementById('report-type').value;
      const comment = document.getElementById('report-comment').value.trim();

      if (!comment) {
        showToast('Escribe un breve comentario o detalle del reporte ciudadano.');
        return;
      }

      space.reviews.unshift({
        author: 'Vecino Verificado',
        date: 'Ahora mismo',
        rating: state.selectedRating,
        text: `[${type}] ${comment}`
      });

      document.getElementById('report-comment').value = '';
      renderSpaceReviews(space);
      showToast(`Reporte enviado (${type}). ¡Gracias por cuidar tu comunidad!`);
    }

    function renderSpaceReviews(space) {
      const listEl = document.getElementById('modal-reviews-list');
      listEl.innerHTML = space.reviews.map(rev => `
        <div class="review-item">
          <div class="review-header">
            <span>${escapeHtml(rev.author)} · <span style="color:#F59E0B;">${'★'.repeat(rev.rating)}</span></span>
            <span style="color:var(--ink-muted); font-weight:500;">${rev.date}</span>
          </div>
          <p style="color:var(--ink-body);">${escapeHtml(rev.text)}</p>
        </div>
      `).join('');
    }

    // -----------------------------------------------------------------------
    // MODAL DE AYUDA Y TOAST
    // -----------------------------------------------------------------------
    function openHelpModal() {
      document.getElementById('help-modal').classList.add('open');
    }

    function closeHelpModal() {
      document.getElementById('help-modal').classList.remove('open');
    }

    function showToast(message) {
      const toast = document.getElementById('toast-box');
      document.getElementById('toast-msg').textContent = message;
      toast.classList.add('show');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => {
        toast.classList.remove('show');
      }, 3600);
    }

    function escapeHtml(str) {
      return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
