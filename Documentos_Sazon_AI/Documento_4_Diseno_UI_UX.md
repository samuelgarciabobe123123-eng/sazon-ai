# Documento 4: Diseño de UI/UX (Bases y Ejemplos Visuales)

El diseño de Sazón AI debe ser limpio, vibrante y accesible. La meta es crear una interfaz que se sienta moderna pero a la vez cálida y familiar, como la cocina de un hogar dominicano.

## 1. Guía de Estilo Visual

### Paleta de Colores

**Primario (Acción y Marca):** Un **Naranja Mango** (`#FF8C00`). Evoca calidez, energía, sabor tropical y es un color apetitoso. Se usaría en botones principales, logos y elementos destacados.

**Secundario (Soporte):** Un **Verde Plátano** (`#7CB342`). Refleja frescura, ingredientes naturales y salud. Ideal para etiquetas, íconos de soporte y el modo "Sazón Saludable".

**Fondo y Base:** Un **Blanco Hueso** o **Crema Claro** (`#FDF5E6`). Más cálido y menos clínico que el blanco puro. Facilita la lectura y da una sensación acogedora.

**Texto Principal:** **Gris Oscuro / Carbón** (`#333333`). Ofrece un alto contraste para una excelente legibilidad sin ser tan duro como el negro puro.

### Tipografía

**Títulos y Encabezados:** **Montserrat** o **Poppins**. Son fuentes sans-serif modernas, redondeadas y amigables. Transmiten claridad y un toque contemporáneo.

**Cuerpo de Texto (Recetas, descripciones):** **Lato** o **Roboto**. Fuentes altamente legibles en pantallas, incluso en tamaños pequeños, crucial para seguir los pasos de una receta.

### Tono de la Interfaz (Microcopy)

El lenguaje debe ser cercano, amigable y utilizar expresiones dominicanas de forma sutil y natural. En lugar de "Procesando su solicitud", podría decir "Buscando el sazón perfecto...". En vez de "Error", un amigable "¡Uy! Se nos quemó el concón. Inténtalo de nuevo."

## 2. Consideraciones de Accesibilidad (UX)

**Alto Contraste:** La combinación de colores elegida (Gris Carbón sobre Crema Claro) asegura una buena legibilidad.

**Tamaño de Fuente Ajustable:** Permitir en la configuración que el usuario aumente el tamaño del texto, especialmente en la vista de recetas.

**Compatibilidad con Screen Readers:** Usar etiquetas ARIA y una estructura HTML semántica para que los lectores de pantalla puedan navegar la app de manera lógica, especialmente en el modo de cocina.

**Iconografía Clara:** Utilizar íconos universales junto con etiquetas de texto para evitar ambigüedad. (Ej. un ícono de corazón con la palabra "Favoritos").

## 3. Wireframes Conceptuales (Descripciones Textuales)

### Pantalla Principal (Dashboard)
- `[Header: Logo de Sazón AI a la izquierda, ícono de Perfil a la derecha]`
- `[Gran titular: "¡Hola, [Nombre]! ¿Qué cocinamos hoy?"]`
- `[Card Principal - Chat IA: Campo de texto grande con placeholder "¿Qué presupuesto tienes?" y un botón de enviar con el color Naranja Mango]`
- `[Debajo, un botón secundario grande con el color Verde Plátano: "Usar lo que tengo en la despensa" con un ícono de cámara]`
- `[Sección Opcional (Scrollable): "Tus Recetas Favoritas" con miniaturas]`

### Pantalla de Detalle de la Receta
- `[Imagen grande y apetitosa generada por IA del plato]`
- `[Abajo, el Título de la Receta en Montserrat grande]`
- `[Iconos horizontales: 🕒 30 min | 🍴 4 personas | ⭐ 4.5/5]`
- `[Pestañas: "Ingredientes" | "Preparación" | "Nutrición"]`
- `[Vista de "Ingredientes": Lista con checkboxes]`
- `[Vista de "Preparación": Pasos numerados con texto grande y claro]`
- `[Botón Flotante Fijo en la parte inferior (Naranja Mango): "¡A Cocinar!"]`

### Pantalla de Cocina (Modo "Manos en la Masa")
- `[Header Mínimo: "Paso 3 de 8"]`
- `[Centro de la pantalla, texto muy grande: "Ahora, sofríe la cebolla y el ajo por 3 minutos."]`
- `[Debajo, un área grande para el Temporizador Activo: "Arroz - 12:45"]`
- `[Footer: Un gran ícono de micrófono que se anima con un círculo pulsante (Verde Plátano) cuando está escuchando. A los lados, botones "Anterior" y "Siguiente"]`

---

Esta guía visual y estructural asegura que Sazón AI no solo sea funcional, sino también un placer de usar, creando una experiencia coherente y atractiva que invita a los usuarios a volver cada día.
