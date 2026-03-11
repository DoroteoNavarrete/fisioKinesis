# Plan de Acción - FisioKinesis Web Demo

## Prompt de Contexto

Eres un desarrollador web experto. Tu tarea es crear una landing page profesional para **FisioKinesis**, una clínica de fisioterapia ubicada en Punta del Este, Uruguay, dirigida por la Lic. Trixy Miranda Russomando.

### Stack Tecnológico
- HTML5 semántico
- CSS3 (variables, flexbox, grid, animaciones)
- JavaScript vanilla (sin frameworks)

### Paleta de Colores
- **Principal:** `#028B95` (turquesa/teal)
- **Secundario:** `#452E72` (púrpura)
- **Blanco:** `#ffffff`
- **Nota:** Navbar y Footer en blanco/neutro ya que el logo incorpora los colores principal y secundario

### Características Principales
- Diseño minimalista y profesional
- 100% responsive (mobile-first)
- Animaciones suaves (scroll reveal, floating elements)
- Modales para información de servicios
- Carrusel de testimonios con soporte táctil
- Botón flotante de WhatsApp

### Referencia
Basado en la estructura y estilos del proyecto BeneFisio (ubicado en `/Ejemplos/beneFisio/`)

---

## Fases de Desarrollo

### Fase 1: Estructura Base
- [ ] Crear archivo `index.html` con estructura HTML5 semántica
- [ ] Configurar meta tags, viewport y enlaces a fuentes (Inter de Google Fonts)
- [ ] Enlazar FontAwesome para iconos
- [ ] Establecer estructura de secciones (navbar, hero, servicios, nosotros, contacto, footer)

### Fase 2: Navbar Responsive
- [ ] Logo a la izquierda (`img/logo.png`)
- [ ] Menú de navegación a la derecha (Inicio, Servicios, Nosotros, Contacto)
- [ ] Implementar hamburger menu para mobile
- [ ] Navbar con fondo blanco y sombra sutil
- [ ] Resaltado de sección activa en scroll

### Fase 3: Sección Hero (Inicio)
- [ ] Layout de dos columnas (texto | imagen)
- [ ] Título: "FisioKinesis"
- [ ] Descripción de la clínica
- [ ] Botón CTA "Reservá tu consulta"
- [ ] Imagen principal con efecto flotante
- [ ] Responsive: columna única en mobile

### Fase 4: Sección Servicios
- [ ] Grid de 6 servicios con iconos:
  1. Rehabilitación y prevención de lesiones
  2. Percepción corporal
  3. Terapia manual
  4. Ejercicio terapéutico
  5. Clases de Fisioterapia y Pilates
  6. Fisioterapia a domicilio
- [ ] Cards interactivas con hover effects
- [ ] Modal de detalle al hacer click
- [ ] Contenido descriptivo para cada servicio

### Fase 5: Sección Nosotros
- [ ] Perfil de la Lic. Trixy Miranda Russomando
  - Foto/avatar profesional (si no hay, usar inicial)
  - Biografía completa
  - Formación y especialidades
  - A quién acompaña
- [ ] Badge de 5 estrellas en Google
- [ ] Carrusel de testimonios (23 opiniones)
  - Avatar con inicial del nombre
  - 5 estrellas
  - Texto del comentario
  - Nombre del paciente
  - Navegación con flechas y dots
  - Soporte para swipe en móvil
  - Autoplay con pausa en interacción

### Fase 6: Sección Contacto
- [ ] Cards de contacto:
  - Llamadas: 093 890 757
  - WhatsApp: 093 890 757
  - Email: fisiokinesisuruguay@gmail.com
  - Facebook: @fisiokinesisuruguay
  - Instagram: @fisiokinesisuruguay
- [ ] Mapa embebido de Google con ubicación
- [ ] Estilos específicos por tipo de contacto

### Fase 7: Footer
- [ ] Layout de dos columnas
- [ ] Izquierda: Logo + Nombre + Slogan
- [ ] Derecha: Links de navegación a secciones
- [ ] Copyright © 2026
- [ ] Fondo neutro (no usar colores del logo)

### Fase 8: Botón Flotante WhatsApp
- [ ] Posición fija abajo a la izquierda
- [ ] Icono de WhatsApp
- [ ] Link directo a chat
- [ ] Efecto pulse/animación para llamar atención
- [ ] Z-index alto para estar siempre visible

### Fase 9: CSS - Variables y Reset
- [ ] Variables CSS con colores y espaciados
- [ ] Reset básico (box-sizing, margin, padding)
- [ ] Tipografía base con Inter
- [ ] Clases utilitarias (container, section, btn-primary)

### Fase 10: CSS - Componentes
- [ ] Estilos de navbar (desktop y mobile)
- [ ] Estilos de hero con animación floating
- [ ] Estilos de service cards y modal
- [ ] Estilos de staff card y testimonios
- [ ] Estilos de contact cards y mapa
- [ ] Estilos de footer

### Fase 11: CSS - Responsive
- [ ] Breakpoint 960px (tablets)
- [ ] Breakpoint 660px (mobile landscape)
- [ ] Breakpoint 440px (mobile portrait)
- [ ] Ajustes de grid, tipografía y espaciados
- [ ] Modal adaptado a mobile (slide from bottom)

### Fase 12: JavaScript
- [ ] Toggle hamburger menu
- [ ] Active link on scroll
- [ ] Scroll reveal animations
- [ ] Modal de servicios (open/close)
- [ ] Carrusel de testimonios
  - Navegación con botones
  - Navegación con dots
  - Soporte táctil (swipe)
  - Autoplay con intervalo

### Fase 13: Testing y Refinamiento
- [ ] Probar en diferentes tamaños de pantalla
- [ ] Verificar todos los links y funcionalidades
- [ ] Optimizar animaciones y transiciones
- [ ] Validar accesibilidad básica (aria-labels, contraste)
- [ ] Ajustes finales de espaciado y alineación

---

## Archivos a Crear

```
fisioKinesis/
├── index.html
├── styles.css
├── script.js
├── img/
│   ├── logo.png (existente)
│   └── 487099642_... (existente, hero image)
├── CONTEXT.md (existente)
├── PLAN_DE_ACCION.md (este archivo)
└── README.md (existente)
```

---

## Testimonios a Incluir (Selección de las 23 opiniones)

Se incluirán testimonios representativos que destaquen:
- Dolor lumbar / espalda
- Rehabilitación postoperatoria (prótesis rodillas)
- Esclerosis múltiple
- Lesiones deportivas (pubalgia, desgarros, tendinosis)
- Pilates terapéutico
- Recuperación de movilidad
- Atención personalizada y cercana

---

## Notas Importantes

1. **Navbar/Footer neutros:** El logo ya contiene los colores #028B95 y #452E72, por lo que navbar y footer usarán fondo blanco/claro para evitar conflicto visual.

2. **Accesibilidad:** Incluir aria-labels en botones, contraste adecuado en textos, navegación por teclado en modales.

3. **Performance:** Imágenes optimizadas, CSS crítico inline si es necesario, lazy loading en mapa.

4. **SEO básico:** Meta description, títulos descriptivos, estructura semántica.
