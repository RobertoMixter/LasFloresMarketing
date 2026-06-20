# Landing Page - Café Las Flores

## Guía Avanzada de Métodos de Extracción de Café

Bienvenido a la landing page de **Café Las Flores**. Esta página está diseñada bajo una arquitectura de "embudo cerrado" para convertir visitantes en leads a través de la descarga de una guía técnica premium.

---

## 📋 Contenido de la Página

### 1. **Hero Block (Primer Impacto Visual)**

- Etiqueta premium: "☕ Guía Premium Gratuita"
- Título principal (H1): "Eleva tu ritual diario: El arte de extraer el café perfecto en casa."
- Subtítulo (H2): Descripción de beneficios de la guía
- Botón CTA principal con diseño premium y alto contraste
- Fotografía de alta calidad de extracción de café (vía Pexels)

### 2. **Sección de Beneficios Clave (3 Columnas)**

- **Ratios de extracción exactos**: Parámetros precisos de agua y café
- **Conservación del grano**: Técnicas para mitigar oxidación
- **Origen de Hacienda**: Información sobre tostado artesanal

### 3. **Formulario de Captura**

- Imagen complementaria de granos de café premium
- Campos optimizados: Nombre y Correo electrónico
- Validación en tiempo real y campo honeypot oculto
- Mensaje de confianza: "Respetamos tu privacidad..."

### 4. **Sección de Prueba Social**

- Testimonial verídico con avatar vinculado a perfil de GitHub
- Aumenta credibilidad y confianza

### 5. **Botón Flotante WhatsApp**

- Soporte inmediato
- Mensaje personalizado preconfigurado

---

## ⚙️ Configuración Técnica

### **Paso 1: Reemplazar IDs de Tracking**

#### Meta Pixel (Facebook/Instagram)

1. Abre `index.html` y busca: `fbq('init', 'YOUR_PIXEL_ID')`
2. Reemplaza `YOUR_PIXEL_ID` con tu ID de píxel de Meta
3. Haz lo mismo en `thank-you.html`

Ejemplo:

```javascript
fbq("init", "123456789012345");
```
