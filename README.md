
# Reto Técnico — Optimización, i18n (A11y) y Pruebas con Jest en React

## Entregables

### Optimización de imágenes
- Se identificó la imagen LCP (header) y se optimizó con preload y srcset en `index.html` y `App.tsx`.
- Imágenes no críticas usan `loading="lazy"`.
- Evidencia: ejecutar Lighthouse antes y después para comparar el LCP.

### Internacionalización (i18n) y Accesibilidad
- Se integró `react-i18next` con detección automática de idioma y selector manual (EN/ES).
- Todos los textos principales y placeholders están traducidos.

### Pruebas con Jest
- 1 prueba de servicio HTTP mockeado (`rickAndMortyService.test.ts`).
- 1 prueba de componente accesible (`SearchBar.test.tsx`).
- 1 prueba de integración componente+servicio+mock (`rickAndMortyIntegration.test.tsx`).
- Para ejecutar: `npx jest --passWithNoTests`

### Notas técnicas
- Se usó Vite + React + TypeScript.
- Se adaptó la configuración para soportar imports de imágenes y pruebas con Jest.
- Ver código fuente para detalles de implementación.

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
