# app-text

Aplicación de demostración del componente `@g-components/lit-text`, un web component basado en Lit para renderizar etiquetas HTML dinámicas.

## 📋 Descripción

Este proyecto muestra el uso del componente `<lit-text>` para crear diferentes elementos HTML (h1-h6, p, span) de forma dinámica mediante atributos.

## 🚀 Instalación

```bash
npm install
```

## 💻 Uso

### Desarrollo

```bash
npm run dev
```

Abre tu navegador en `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 📦 Dependencias

- **lit**: ^3.3.1 - Framework para web components
- **@g-components/lit-text**: ^1.0.2 - Componente de texto dinámico

## 🔧 Uso del componente

```javascript
import "@g-components/lit-text";

// En tu template
html`
  <lit-text tag-html="h1" content="Título principal"></lit-text>
  <lit-text tag-html="p" content="Párrafo de texto"></lit-text>
  <lit-text tag-html="span" content="Texto en línea"></lit-text>
`
```

### Atributos

- `tag-html`: Etiqueta HTML a renderizar (h1, h2, h3, h4, h5, h6, p, span, etc.)
- `content`: Contenido de texto a mostrar dentro de la etiqueta

## 📄 Licencia

MIT

## 👤 Autor

Gaddiel Gómez
