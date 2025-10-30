# Documento 3: Arquitectura y Flujo de Usuario (User Flow)

Este documento presenta un esquema de la navegación del usuario a través de la aplicación, desde la primera vez que la abre hasta que completa una comida. También se describen las pantallas principales que componen la arquitectura de la información.

## Flujo de Usuario Principal (Caso de Uso: Planificación por Presupuesto)

Este es el "camino feliz" más común que un usuario tomará en la aplicación.

### Paso 1: Onboarding y Configuración Inicial (Primera vez)
`Pantalla de Bienvenida` → `Creación de Cuenta (Email/Google/Facebook)` → `Configuración del Perfil Familiar (Nº personas, alergias, etc.)` → `Configuración de Colmados de Confianza (Opcional, se puede omitir)` → `Redirige a la Pantalla Principal (Dashboard)`.

### Paso 2: Inicio de la Planificación
`Pantalla Principal (Dashboard)` → Usuario presiona el botón principal "Planificar Comida" o inicia el chat.

### Paso 3: Interacción con la IA
`Pantalla de Chat IA` → Usuario escribe: "Tengo RD$500 para el almuerzo de hoy" → La IA responde y presenta 3 opciones de menú en tarjetas interactivas (con nombre del plato e imagen generada por IA).

### Paso 4: Selección y Detalle del Menú
Usuario selecciona `Tarjeta de Opción de Menú 1` → `Pantalla de Detalle de la Receta`.

Esta pantalla muestra: Imagen del plato, resumen (tiempo, dificultad), información nutricional, lista de ingredientes y pasos de la receta.

### Paso 5: Gestión de la Lista de Compras
En `Pantalla de Detalle de la Receta`, usuario presiona el botón "Crear Lista de Compras" → `Pantalla de Lista de Compras`.

La app cruza los ingredientes de la receta con el inventario (si está disponible) y muestra solo lo que falta.

Usuario presiona "Enviar a Colmado" → Se abre un selector con sus colmados guardados → Selecciona uno → La app abre WhatsApp con un mensaje pre-formateado listo para enviar.

### Paso 6: Cocina Guiada
En `Pantalla de Detalle de la Receta`, usuario presiona "Empezar a Cocinar" → `Pantalla de Cocina (Modo "Manos en la Masa")`.

La interfaz cambia a una vista simplificada, con texto grande.

El usuario puede activar el Asistente de Voz. El indicador de "escuchando" se activa.

Usuario dice "Sazón, primer paso" → La app lee el primer paso en voz alta.

Usuario dice "Pon un temporizador para el arroz de 20 minutos" → La app confirma por voz y muestra el temporizador en pantalla.

El flujo continúa hasta el último paso.

### Paso 7: Finalización
`Pantalla de Cocina` → La app anuncia "¡Receta completada! ¡Buen provecho!" → Ofrece botones para "Guardar en Favoritos" o "Volver al Inicio".

## Flujo Alternativo: "Modo Resolución"

`Pantalla Principal (Dashboard)` → Usuario presiona el botón "Usar lo que tengo" → Abre la cámara del teléfono → Usuario toma una foto de sus ingredientes → La IA procesa la imagen y presenta recetas compatibles → El flujo continúa desde el **Paso 4**.

## Descripción de Pantallas Principales

### 1. Dashboard / Pantalla Principal
**Contenido:** Saludo personalizado ("Hola, [Nombre]"). Acceso directo al Chat IA. Botones grandes para las acciones principales: "Planificar con Presupuesto" y "Modo Resolución". Quizás una sección de "Sugerencias del Día" o acceso a recetas favoritas.

**Función:** Punto de partida central y acceso rápido a las funciones clave.

### 2. Pantalla de Chat IA
**Contenido:** Interfaz de chat clásica. Campo de texto para el usuario y burbujas de conversación. Las respuestas de la IA (sugerencias de menú) se muestran como tarjetas ricas en contenido (imagen, título, botones).

**Función:** El cerebro de la aplicación, donde ocurre la interacción principal para la planificación.

### 3. Pantalla de Detalle de la Receta
**Contenido:** Vista completa de una receta. Incluye imagen grande, datos clave (tiempo, porciones, nutrición), lista de ingredientes (con checkboxes) y los pasos de preparación. Contiene los botones de acción "Crear Lista de Compras" y "Empezar a Cocinar".

**Función:** Centro de información para una receta específica.

### 4. Pantalla de Cocina (Modo Asistente)
**Contenido:** Interfaz de usuario simplificada y de alto contraste. Muestra un paso a la vez con texto grande. Indicador visual del estado del micrófono (escuchando/procesando/inactivo). Vista de los temporizadores activos.

**Función:** Proporcionar una experiencia de usuario óptima y segura durante la cocción.

### 5. Pantalla de Perfil / Configuración
**Contenido:** Permite al usuario editar su perfil familiar, gestionar sus colmados de confianza, ver sus recetas favoritas guardadas y configurar preferencias de la app (como activar/desactivar el modo "Sazón Saludable" por defecto).

**Función:** Personalización y gestión de la cuenta.

---

Este flujo define el esqueleto de la aplicación y cómo las diferentes funcionalidades se conectan para crear una experiencia de usuario cohesiva y lógica.
