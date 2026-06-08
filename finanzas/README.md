# MisFinanzas — PWA

App personal de control de gastos y metas de ahorro.
Funciona en iPhone como app nativa instalada desde Safari.

---

## Estructura del proyecto

```
finanzas/
├── index.html          ← Estructura HTML de la app
├── manifest.json       ← Configuración PWA (para instalarse en iPhone)
├── icon.svg            ← Ícono de la app
├── css/
│   ├── base.css        ← Variables, reset, layout general
│   ├── components.css  ← Header, tabs, tarjetas, transacciones, metas
│   └── modals.css      ← Modales, formularios, botones
└── js/
    ├── storage.js      ← Lectura/escritura en localStorage
    ├── format.js       ← Formateo de números, fechas y strings
    ├── transactions.js ← Lógica de movimientos (CRUD + modal)
    ├── goals.js        ← Lógica de metas (CRUD + modal de mover dinero)
    ├── render.js       ← Renderizado del DOM
    └── app.js          ← Controlador principal, estado, inicialización
```

---

## Cómo publicar gratis (GitHub Pages)

### 1. Crear cuenta en GitHub
- Ve a https://github.com y regístrate (es gratis)

### 2. Crear un repositorio nuevo
- Click en "New repository"
- Nombre: `misfinanzas`
- Marca "Public"
- Click "Create repository"

### 3. Subir los archivos
- En la página del repositorio, click en "uploading an existing file"
- Sube TODOS los archivos y carpetas del proyecto
  - index.html
  - manifest.json
  - icon.svg
  - La carpeta css/ con sus 3 archivos
  - La carpeta js/ con sus 6 archivos
- Click "Commit changes"

### 4. Activar GitHub Pages
- Ve a Settings → Pages
- En "Source" selecciona la rama "main"
- Click Save
- Tu app estará disponible en:
  https://TU_USUARIO.github.io/misfinanzas/

### 5. Instalar en iPhone
- Abre **Safari** en tu iPhone (no Chrome)
- Ve a la URL de arriba
- Toca el botón de compartir (cuadrado con flecha ↑)
- Selecciona **"Añadir a pantalla de inicio"**
- Ponle el nombre que quieras y confirma
- ¡Ya tienes tu app instalada! 🎉

---

## Notas importantes

- Los datos se guardan en tu iPhone con localStorage
- No se sincronizan entre dispositivos (es solo tuyo)
- No borres los datos del sitio en Safari o perderás tu historial
- Funciona sin internet una vez instalada
- Para actualizar la app, vuelve a subir los archivos a GitHub
