# CodeChat - Generador de Interfaces con IA

Aplicación tipo [v0](https://v0.dev) que permite generar interfaces visuales a partir de prompts en lenguaje natural. El usuario describe lo que quiere construir, la IA genera código de interfaz, y la aplicación renderiza una preview visual en tiempo real.

---

## 🎯 Objetivo

Construir una versión funcional y simplificada de una herramienta de generación de interfaces con IA, con arquitectura limpia, seguridad, y buena experiencia de usuario.

---

## 🏗️ Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| **Frontend** | React 18 + TypeScript + Tailwind CSS v4 + Vite |
| **Backend** | NestJS + TypeScript |
| **IA** | Moonshot AI (Kimi) vía API compatible con OpenAI |
| **Syntax Highlighting** | PrismJS |
| **Preview** | iframe sandboxed + React 18 UMD + Babel Standalone |

---

## 📁 Estructura del Proyecto

```
chanllenge_ml/
├── frontend/                 # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/       # ChatInterface, ChatMessage, ChatInput, CodePreview, Sidebar
│   │   ├── hooks/            # useChat (estado + localStorage)
│   │   ├── lib/              # mockResponses (fallback local)
│   │   ├── types/            # Interfaces TypeScript
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                  # NestJS
│   ├── src/
│   │   ├── generate-ui/      # Controller, Service, DTOs, Module
│   │   ├── ai/               # AiService (wrapper del proveedor IA)
│   │   ├── agents/           # Multi-agent pipeline (frontend, backend, qa, sandbox)
│   │   ├── sandbox-render/   # Sandbox rendering service
│   │   ├── common/           # Tipos compartidos, filtros de error
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env
│   ├── package.json
│   └── nest-cli.json
│
└── readme.md                 # Este archivo
```

---

## 🚀 Instrucciones de Instalación

### Prerrequisitos

- Node.js v20+ (usar `nvm`)
- npm o yarn

### 1. Clonar e instalar dependencias

```bash
# Backend
cd backend
nvm use 20
npm install

# Frontend (en otra terminal)
cd frontend
nvm use 20
npm install
```

### 2. Configurar variables de entorno

**Backend** (`backend/.env`):

```env
# Proveedor de IA: openai | kimi
AI_PROVIDER=kimi

# Tu API Key (reemplazar con una válida)
AI_API_KEY=sk-kimi-MeliiUHYCImdwDDaZ069q2zngTkByREhHnbfsq6gv23bFdZnY22t6eVfyBfGqFhv

# Modelo
AI_MODEL=kimi-k2-0711-preview

# Servidor
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:5173

# Fallback automático a mock si la key falla
USE_MOCK=false
AUTO_FALLBACK_TO_MOCK=true
```

**Frontend** (`frontend/.env`):

```env
# El proxy de Vite redirige /api al backend automáticamente
# No se requiere configuración adicional para desarrollo
```

### 3. Levantar servicios

```bash
# Terminal 1 - Backend
cd backend
npm run start:dev
# → http://localhost:3000
# → Docs Swagger: http://localhost:3000/api/docs

# Terminal 2 - Frontend
cd frontend
npm run dev
# → http://localhost:5173
```

---

## 🔄 Flujo de la Aplicación

```
┌─────────────┐     ┌─────────────────┐     ┌─────────────┐
│   Usuario   │────▶│  React Frontend │────▶│  NestJS API │
│  (prompt)   │     │                 │     │             │
└─────────────┘     └─────────────────┘     └──────┬──────┘
                                                   │
                    ┌─────────────────┐            │
                    │  Preview Visual │◀───────────┘
                    │   (iframe)      │    (código TSX)
                    └─────────────────┘
                                                   │
                                                   ▼
                                            ┌─────────────┐
                                            │  Moonshot   │
                                            │   AI (Kimi) │
                                            └─────────────┘
```

### Pipeline de Generación (Backend)

El backend utiliza un pipeline de **multi-agentes**:

1. **Frontend Agent**: Genera el código React/Tailwind a partir del prompt
2. **Backend Agent**: Analiza si se necesita lógica de backend adicional
3. **QA Agent**: Valida que el código sea válido y seguro
4. **Sandbox Agent**: Prepara el código para renderizado en sandbox

Si la API key de IA es inválida o falla, el sistema cae automáticamente a **modo mock** (`AUTO_FALLBACK_TO_MOCK=true`) para que la aplicación siga funcionando.

---

## 🎨 Características

### Frontend

- **Chat interface**: Diseño tipo ChatGPT con burbujas de mensaje, timestamps y avatares
- **Preview visual**: Renderizado de componentes React en iframe aislado
- **Vista de código**: Syntax highlighting con PrismJS (tema dark)
- **Tabs**: Alternar entre "Vista previa" y "Código"
- **Copiar código**: Botón para copiar al portapapeles
- **Expandir**: Modo fullscreen para preview y código
- **Regenerar**: Botón para regenerar la última respuesta
- **Historial persistente**: Guardado en `localStorage`
- **Sidebar**: Lista de conversaciones con CRUD
- **Sugerencias rápidas**: Botones de prompts predefinidos
- **Modo oscuro**: Soporte completo dark mode
- **Responsive**: Layout adaptativo con drawer en móvil

### Backend

- **Endpoint REST**: `POST /api/generate-ui`
- **Validación de DTOs**: Usando `class-validator`
- **Manejo de errores**: Filtro global de excepciones HTTP
- **Swagger Docs**: Documentación automática en `/api/docs`
- **CORS**: Configurado para desarrollo
- **Multi-agent pipeline**: Orquestación de 4 agentes
- **Historial en memoria**: Últimas 50 generaciones
- **Auto-fallback**: Caída a mock mode si la IA falla

---

## 🔒 Seguridad

### API Keys

- La API key de IA **nunca se expone en el frontend**
- Se almacena únicamente en variables de entorno del backend
- El frontend se comunica con el backend vía proxy de Vite

### Renderizado de Código Generado

La aplicación renderiza código generado por IA, lo cual implica riesgos de seguridad. La estrategia actual es:

| Aspecto | Implementación |
|---------|---------------|
| **Aislamiento** | iframe con `sandbox="allow-scripts"` |
| **Sin plugins** | No se permiten plugins de navegador dentro del iframe |
| **Sin cookies** | El iframe no hereda cookies del dominio padre |
| **Sin acceso al DOM padre** | Same-origin policy impide acceso |
| **Error handling** | El código se ejecuta dentro de un `try/catch` en Babel |
| **Sin APIs peligrosas** | El prompt de sistema prohíbe `eval`, `document.write`, fetch, etc. |

### Limitaciones de Seguridad Actuales

- `allow-scripts` en el sandbox permite ejecutar JavaScript arbitrario dentro del iframe
- Un atacante podría generar código que haga mining de crypto o redirecciones dentro del iframe
- **No hay sanitización del código generado** más allá del prompt de sistema
- No se usa CSP (Content Security Policy) dentro del iframe
- No se valida el AST del código antes de renderizar

### Mejoras de Seguridad Futuras

- Implementar CSP estricto dentro del iframe
- Sanitizar el código con un parser AST (Babel parser) antes de renderizar
- Usar un Web Worker o ShadowRealm para aislamiento real
- Implementar rate limiting por usuario
- Agregar allowlist de componentes React permitidos
- Usar un sandbox de terceros (CodeSandbox, StackBlitz) para previews

---

## 📐 Decisiones Técnicas

### ¿Por qué iframe + React UMD?

Elegí renderizar el código generado en un iframe usando React 18 UMD + Babel Standalone porque:

1. **Aislamiento**: El iframe proporciona un DOM y contexto de ejecución separados
2. **Sin build step**: No requiere compilar el código generado en el servidor
3. **Tailwind funciona**: CDN de Tailwind puede cargarse dentro del iframe
4. **Rápido de implementar**: No requiere infraestructura adicional

**Trade-off**: Menos seguro que un sandbox real, pero suficiente para un MVP.

### ¿Por qué localStorage para historial?

- No requiere base de datos ni backend stateful
- Persistencia entre sesiones del navegador
- Suficiente para un MVP de un usuario

**Trade-off**: No funciona entre dispositivos ni navegadores. No escala a múltiples usuarios.

### ¿Por qué fallback a mock mode?

- Permite desarrollar y probar sin gastar tokens de IA
- La app sigue funcionando si el proveedor de IA está caído
- Útil para demos y testing

### ¿Por qué NestJS?

- Arquitectura modular que escala bien
- Inyección de dependencias nativa
- Decoradores claros para controllers, services, DTOs
- Swagger integrado para documentación
- Fácil de testear

---

## 🧪 Manejo de Estados

La aplicación maneja los siguientes estados:

| Estado | Frontend | Backend |
|--------|----------|---------|
| Inicial | Pantalla vacía con sugerencias | — |
| Prompt vacío | Input vacío, botón deshabilitado | — |
| Generando | Spinner animado, botón cancelar | Logs de agentes en consola |
| Resultado | Preview + código + metadata | 200 con código generado |
| Error backend | Banner rojo + fallback demo | 500 con mensaje claro |
| Error IA | Banner rojo + fallback demo | Log de error, fallback mock |
| Respuesta vacía | Mensaje "La IA no devolvió código" | — |
| Código no renderizable | Error en iframe con mensaje | — |
| Sin historial | Pantalla inicial | — |

---

## 📝 API Endpoints

### `POST /api/generate-ui`

Genera una interfaz a partir de un prompt.

**Request:**
```json
{
  "prompt": "Create a landing page for an AI course",
  "style": "modern dark"
}
```

**Response (200):**
```json
{
  "id": "uuid",
  "prompt": "Create a landing page for an AI course",
  "code": "export default function GeneratedPage() { ... }",
  "compiledHtml": "<!DOCTYPE html>...",
  "metadata": {
    "model": "kimi-k2-0711-preview",
    "provider": "kimi",
    "agentChain": ["frontend-agent", "backend-agent", "qa-agent", "sandbox-agent"],
    "tokensUsed": 2048,
    "generationTimeMs": 3420
  },
  "createdAt": "2026-05-13T16:00:00.000Z"
}
```

### `POST /api/generate-ui/regenerate`

Regenera una interfaz con variación.

### `GET /api/generate-ui/history`

Lista el historial de generaciones (en memoria).

### `GET /api/generate-ui/history/:id`

Obtiene una generación específica.

---

## 🐛 Limitaciones Conocidas

1. **No hay autenticación**: Cualquiera puede usar la API si tiene acceso al backend
2. **Historial en memoria**: Se pierde al reiniciar el backend
3. **Sin base de datos**: No hay persistencia de generaciones en servidor
4. **Sandbox básico**: El iframe con `allow-scripts` no es un sandbox perfecto
5. **Sin streaming**: La generación espera la respuesta completa de la IA
6. **Key expuesta en .env**: La API key está en el archivo `.env` del repo (debería estar en un secrets manager)
7. **Sin tests**: No hay tests unitarios ni de integración
8. **Sin deploy**: No hay configuración de Docker ni CI/CD
9. **Responsive previews**: No hay modo tablet/mobile para la preview
10. **Sin editor visual**: No se puede editar el código generado desde la UI

---

## 🔮 Mejoras Futuras

- [ ] Streaming de generación (mostrar código mientras se genera)
- [ ] Persistir historial en base de datos (PostgreSQL + Prisma)
- [ ] Autenticación de usuarios (OAuth, JWT)
- [ ] Tests unitarios y de integración (Jest, React Testing Library)
- [ ] Docker + Docker Compose para desarrollo
- [ ] Deploy en Vercel (frontend) + Railway/Render (backend)
- [ ] Editor visual del código generado (Monaco Editor)
- [ ] Previews responsive (desktop, tablet, mobile)
- [ ] Selector de estilo visual antes de generar
- [ ] Permitir pedir cambios sobre la generación actual
- [ ] Exportar como HTML, React component, o Next.js page
- [ ] Implementar CSP estricto en el iframe
- [ ] Sanitizar código con AST parser antes de renderizar
- [ ] Agregar templates de referencia para guiar a la IA
- [ ] Sistema de versiones (guardar múltiples variantes)
- [ ] Rate limiting y quotas por usuario

---

## 📄 Licencia

MIT - Proyecto de challenge técnico.
