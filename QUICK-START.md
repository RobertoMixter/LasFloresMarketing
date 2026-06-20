# 🚀 CHECKLIST DE CONFIGURACIÓN RÁPIDA

## Configuración Inmediata (5 minutos)

### 1. Meta Pixel

- [ ] Accede a [Meta Business Suite](https://business.facebook.com)
- [ ] Obtén tu **Pixel ID** (9-15 dígitos)
- [ ] Reemplaza `YOUR_PIXEL_ID` en:
  - [ ] `index.html` (línea ~30)
  - [ ] `thank-you.html` (línea ~32)

**Comando de búsqueda**: Busca "YOUR_PIXEL_ID" en ambos archivos

---

### 2. Google Tag Manager

- [ ] Accede a [Google Tag Manager](https://tagmanager.google.com)
- [ ] Crea contenedor: `Landing Page`
- [ ] Obtén tu **GTM ID** (formato: GTM-XXXXXXX)
- [ ] Reemplaza `GTM-XXXXXXX` en:
  - [ ] `index.html` (línea ~38)
  - [ ] `thank-you.html` (línea ~42)
  - [ ] `script.js` (línea ~16)

**Comando de búsqueda**: Busca "GTM-XXXXXXX" en los tres archivos

---

### 3. WhatsApp

- [ ] Obtén tu número de WhatsApp (formato: código país + número)
  - Ejemplo: `+50512345678`
- [ ] Reemplaza `YOUR_WHATSAPP_NUMBER` en:
  - [ ] `index.html` (línea ~126)
  - [ ] `thank-you.html` (línea ~159)

**Comando de búsqueda**: Busca "YOUR_WHATSAPP_NUMBER" en ambos archivos

---

### 4. Endpoint del Formulario

- [ ] Prepara tu backend/API para recibir datos
- [ ] Obtén la URL del endpoint
- [ ] Reemplaza en `script.js`:
  ```javascript
  FORM_ENDPOINT: "[https://tu-api.com/subscribe](https://tu-api.com/subscribe)";
  ```
