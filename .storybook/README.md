# Storybook - Web Components

Este proyecto utiliza Storybook para desarrollar y probar los Web Components de forma aislada.

## 🚀 Iniciar Storybook

Para iniciar el servidor de desarrollo de Storybook:

```bash
pnpm run storybook
```

Esto abrirá Storybook en `http://localhost:6006`

## 📦 Build de Storybook

Para crear una versión estática de Storybook:

```bash
pnpm run build-storybook
```

Los archivos se generarán en la carpeta `storybook-static/`

## 📚 Componentes Disponibles

### NextGpCard

Componente que muestra información del próximo Gran Premio de MotoGP con un contador regresivo.

**Variantes disponibles:**
- **Default**: Visualización estándar del componente
- **With Custom Background**: Componente con un fondo degradado personalizado
- **Responsive**: Vista del componente en modo móvil

## 🎨 Características

- ✅ Internacionalización automática (ES, EN, FR, DE, IT, PT)
- ✅ Diseño responsive
- ✅ Contador en tiempo real
- ✅ Datos dinámicos desde JSON
- ✅ Shadow DOM para encapsulación de estilos

## 📝 Crear nuevas historias

Para crear una nueva historia para un componente:

1. Crea un archivo `*.stories.ts` junto a tu componente
2. Importa el componente y las utilidades de Storybook
3. Define las variantes del componente

Ejemplo:

\`\`\`typescript
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import "./MiComponente";

const meta: Meta = {
  title: "Components/MiComponente",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html\`<mi-componente></mi-componente>\`,
};
\`\`\`

## 🔧 Configuración

La configuración de Storybook se encuentra en:
- `.storybook/main.ts` - Configuración principal
- `.storybook/preview.ts` - Configuración de preview y parámetros globales
