# Proyecto Full Stack con React y Ollama

> 🚀 Proyecto educativo que integra React y el modelo de lenguaje Ollama, demostrando la implementación de IA en aplicaciones web modernas con ejemplos desde básicos hasta avanzados.

Este proyecto es una demostración de integración de React con el modelo de lenguaje Ollama, incluyendo tanto ejemplos básicos de React como una implementación más compleja usando Vite.

## Estructura del Proyecto

```
├── index.js            # Integración con Ollama
├── react.html         # Ejemplo básico de React
├── test.js           # Archivo de prueba para Ollama
└── clase-react/      # Proyecto React con Vite
    ├── public/
    ├── src/
    └── ...
```

## Características Principales

### 1. Integración con Ollama
- Implementación de chat usando el modelo llama3.2:1b
- Manejo de errores y sistema de reportes
- API asíncrona para consultas al modelo

### 2. Ejemplos de React
- Demostración básica de React usando CDN (`react.html`)
- Proyecto completo con Vite en el directorio `clase-react/`

## Requisitos
- Node.js
- Ollama instalado y configurado
- Servidor web local (XAMPP)

## Iniciar el Proyecto

### Ejemplo Básico de React
Abrir `react.html` en un navegador a través de un servidor web local.

### Proyecto React con Vite
```bash
cd clase-react
npm install
npm run dev
```

## Uso de la API de Ollama

```javascript
import { preguntarOllama } from "./index.js";

// Ejemplo de uso
const respuesta = await preguntarOllama("¿Me puedes decir cuanto es 2 + 2?");
console.log(respuesta);
```

## Estructura del Proyecto React con Vite

El proyecto en `clase-react/` está configurado con:
- ESLint para linting
- Vite para desarrollo rápido
- Estructura de componentes moderna

## Desarrollo

Este proyecto sirve como ejemplo de:
1. Integración de modelos de lenguaje en aplicaciones web
2. Diferentes formas de implementar React
3. Buenas prácticas de desarrollo frontend

## Notas
- El proyecto está en desarrollo activo
- Se recomienda revisar la documentación de Ollama para configuración adicional
- El ejemplo básico de React usa la versión 18 mediante CDN
