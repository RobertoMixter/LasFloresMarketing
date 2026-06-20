# Configuración de Google Tag Manager (GTM)

## Guía de Configuración Paso a Paso

### 1. Crear Contenedor GTM

1. Ve a [Google Tag Manager](https://tagmanager.google.com)
2. Haz clic en "Crear cuenta"
3. Nombre de cuenta: `Café Las Flores`
4. Nombre del contenedor: `Landing Page`
5. Selecciona plataforma: `Web`
6. Acepta los términos y crea el contenedor
7. **Copia tu GTM ID** (formato: GTM-XXXXXXX)

### 2. Instalar Código GTM

El código GTM ya está incluido en:

- `index.html` (línea ~24)
- `thank-you.html` (línea ~29)

Solo necesitas reemplazar `GTM-XXXXXXX` con tu ID real.

---

## 📊 Configurar Eventos en GTM

### **Evento 1: Form Start**

**Cuándo se dispara**: Primera interacción con campos de entrada

#### Crear Variable Activador (Trigger):

1. En GTM, ve a **Desencadenadores**
2. Haz clic en **Nuevo**
3. Nombre: `Form Interaction`
4. Tipo: **Click personalizado**
5. Configurar:
   - Nombre de evento personalizado: `form_start`
   - Activar cuando: Evento personalizado `form_start`
6. Guardar

#### Crear Etiqueta:

1. Ve a **Etiquetas**
2. Haz clic en **Nueva**
3. Nombre: `GA4 - Form Start`
4. Tipo: **Google Analytics: Configuración de GA4**
5. Configurar:
   - ID de medición: `G-XXXXXXX` (tu GA4 ID)
   - Evento: `form_start`
   - Parámetros:
     - `form_id` → `captureForm`
     - `form_name` → `Lead Capture Form`
6. Desencadenador: `Form Interaction`
7. Guardar

---

### **Evento 2: Form Submit**

**Cuándo se dispara**: Envío exitoso del formulario

#### Crear Variable Activador (Trigger):

1. Ve a **Desencadenadores**
2. Haz clic en **Nuevo**
3. Nombre: `Form Submission`
4. Tipo: **Click personalizado**
5. Configurar:
   - Nombre de evento personalizado: `form_submit`
   - Activar cuando: Evento personalizado `form_submit`
6. Guardar

#### Crear Etiqueta:

1. Ve a **Etiquetas**
2. Haz clic en **Nueva**
3. Nombre: `GA4 - Form Submit`
4. Tipo: **Google Analytics: Configuración de GA4**
5. Configurar:
   - ID de medición: `G-XXXXXXX`
   - Evento: `form_submit`
   - Parámetros:
     - `form_id` → `captureForm`
     - `form_name` → `Lead Capture Form`
6. Desencadenador: `Form Submission`
7. Guardar

---

### **Evento 3: CTA Click**

**Cuándo se dispara**: Click en botones principales de CTA

#### Crear Variable Activador (Trigger):

1. Ve a **Desencadenadores**
2. Haz clic en **Nuevo**
3. Nombre: `CTA Button Click`
4. Tipo: **Click personalizado**
5. Configurar:
   - Nombre de evento personalizado: `cta_click`
6. Guardar

#### Crear Etiqueta:

1. Ve a **Etiquetas**
2. Haz clic en **Nueva**
3. Nombre: `GA4 - CTA Click`
4. Tipo: **Google Analytics: Configuración de GA4**
5. Configurar:
   - ID de medición: `G-XXXXXXX`
   - Evento: `cta_click`
6. Desencadenador: `CTA Button Click`
7. Guardar

---

### **Evento 4: Scroll Depth**

**Cuándo se dispara**: Usuario hace scroll a 25%, 50%, 75%, 100%

#### Crear Variable Activador (Trigger):

1. Ve a **Desencadenadores**
2. Haz clic en **Nuevo**
3. Nombre: `Scroll Depth - 25%`
4. Tipo: **Scroll del DOM**
5. Configurar:
   - Scroll del porcentaje: `25`
6. Guardar

Repite para 50%, 75%, y 100%

#### Crear Etiquetas:

Para cada porcentaje (25%, 50%, 75%, 100%):

1. Ve a **Etiquetas**
2. Haz clic en **Nueva**
3. Nombre: `GA4 - Scroll Depth {{scroll_depth}}`
4. Tipo: **Google Analytics: Configuración de GA4**
5. Configurar:
   - ID de medición: `G-XXXXXXX`
   - Evento: `scroll_depth`
   - Parámetros:
     - `depth` → `25%` (según corresponda)
6. Desencadenador: `Scroll Depth - 25%` (según corresponda)
7. Guardar

---

## 🔗 Integración con Google Analytics 4

### **Paso 1: Crear Propiedad GA4**

1. Ve a [Google Analytics](https://analytics.google.com)
2. Haz clic en **Administrar**
3. Crea una nueva propiedad: `Café Las Flores - Landing`
4. Plataforma: `Web`
5. **Copia tu ID de Medición** (G-XXXXXXX)

### **Paso 2: Vincular GTM a GA4**

1. En GTM, ve a **Variables**
2. En "Variables de compilación", activa:
   - `Evento`
   - `Parámetros`
3. En GA4, sección de conexión:
   - Copia tu ID de medición: `G-XXXXXXX`

### **Paso 3: Crear Variable de Configuración**

1. En GTM, ve a **Variables**
2. Haz clic en **Nueva** (en Tu variable personalizada)
3. Nombre: `GA4 - Configuration`
4. Tipo: **Google Analytics: Configuración de GA4**
5. ID de medición: `G-XXXXXXX`
6. Guardar

---

## 🎯 Crear Audiencias en GA4

### **Audiencia 1: Descargadores de Guía**

1. En GA4, ve a **Administración → Audiencias**
2. Haz clic en **Nueva audiencia**
3. Nombre: `Guide Downloaders`
4. Condiciones:
   - Evento: `form_submit`
5. Crear audiencia

### **Audiencia 2: Usuarios Activos en Hero**

1. Haz clic en **Nueva audiencia**
2. Nombre: `Hero Interaction`
3. Condiciones:
   - Evento: `cta_click`
4. Crear audiencia

---

## 📱 Integración con Meta Pixel

Meta Pixel ya está configurado en HTML con eventos estándar:

- `PageView`: Automático
- `Lead`: En página de agradecimiento
- `GuideDownload`: Evento personalizado

Solo necesitas cambiar `YOUR_PIXEL_ID` por tu ID real.

---

## 📊 Dashboard GA4 Recomendado

### **Crear Reporte Personalizado:**

1. En GA4, ve a **Informes**
2. Haz clic en **Crear nuevo reporte**
3. Tipo: **Tabla libre**
4. Filas:
   - Nombre del evento
   - País
   - Dispositivo
5. Valores:
   - Recuentos de eventos
   - Usuarios únicos
6. Filtros:
   - Evento = `form_submit`
7. Guardar

---

## 🔍 Verificar Configuración

### **Usar Preview Mode en GTM:**

1. En GTM, haz clic en **Vista previa**
2. Abre tu landing page en una nueva pestaña
3. Deberías ver etiquetas disparándose en el panel

### **Usar Google Analytics Real-Time:**

1. En GA4, ve a **Informes → Tiempo real**
2. Abre tu landing page en otra pestaña
3. Deberías ver eventos apareciendo

### **Usar Meta Pixel Helper:**

1. Instala extensión: "Meta Pixel Helper" en Chrome
2. Abre tu landing page
3. Haz clic en el icono de la extensión
4. Verifica eventos de Pixel disparándose

---

## ⚙️ Configuración Avanzada

### **Data Layer (dataLayer)**

El objeto `dataLayer` en GTM contiene variables disponibles:

```javascript
dataLayer.push({
  event: "form_submit",
  form_id: "captureForm",
  form_name: "Lead Capture Form",
  email: "user@example.com",
  timestamp: "2026-06-20T10:30:00Z",
});
```

### **Crear Variable Personalizada en GTM:**

1. Ve a **Variables → Nueva**
2. Nombre: `Email Address`
3. Tipo: **Variable de capa de datos**
4. Nombre de la capa de datos: `email`
5. Guardar

Ahora puedes usar `{{Email Address}}` en cualquier etiqueta.

---

## 🚨 Troubleshooting

### **Los eventos no aparecen en GA4**

- [ ] Verifica que el ID de Medición sea correcto
- [ ] Revisa que GTM esté correctamente instalado
- [ ] Usa Preview Mode en GTM
- [ ] Revisa la consola del navegador (F12) para errores
- [ ] Espera 24-48 horas para que GA4 procese datos

### **Meta Pixel no registra conversiones**

- [ ] Verifica que tu Pixel ID sea correcto
- [ ] Usa Meta Pixel Helper para debuggear
- [ ] Asegúrate de tener acceso de administrador en tu Pixel
- [ ] Verifica que thank-you.html tenga el evento `Lead`

### **Eventos duplicados**

- [ ] Verifica que no haya múltiples etiquetas GA4
- [ ] Revisa que el `dataLayer.push()` no esté duplicado
- [ ] Limpia el cache del navegador y GTM

---

## 📈 Próximos Pasos

1. **Crear Conversion Goals**: Define qué es "éxito" (formulario completado)
2. **Configurar Alertas**: Recibe notificaciones sobre cambios importantes
3. **Crear Dashboards**: Visualiza KPIs en tiempo real
4. **A/B Testing**: Prueba diferentes versiones de tu landing

---

## 🔐 Seguridad y Privacidad

- Usa **Server-Side GTM** si tienes datos sensibles
- Implementa **Google Consent Mode** para GDPR
- Audita regularmente qué datos se envían a servicios terceros
- Cumple con políticas de privacidad locales

---

**Última actualización**: 2026-06-20
