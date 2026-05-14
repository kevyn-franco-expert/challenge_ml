# AI UI Builder - Backend

Backend construido con **NestJS** y **TypeScript** para el challenge AI UI Builder.

## Características

- **Arquitectura Multi-Agente**:
  - `Frontend Agent`: Genera código React/TSX a partir del prompt
  - `Backend Agent`: Detecta y mejora con lógica de servidor si es necesario
  - `QA Agent`: Valida seguridad y calidad del código generado
  - `Sandbox Agent`: Prepara el código para renderizado seguro
- **Orquestador**: Coordina el pipeline de agentes secuencialmente
- **Integración con IA**: Soporta OpenAI (y es extensible a otros proveedores)
- **Modo Mock**: Funciona sin API key para desarrollo y testing
- **Sandbox Rendering**: Convierte TSX a HTML standalone para preview en iframe
- **Historial**: Mantiene últimas 50 generaciones en memoria
- **Swagger Docs**: Documentación automática en `/api/docs`

## Requisitos

- Node.js 20 (gestionado via nvm)

## Configuración

```bash
# En la raíz del proyecto
cd backend

# Usar Node 20 via nvm
nvm use

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Editar .env con tu API key de OpenAI
```

## Variables de Entorno

```env
AI_PROVIDER=openai
AI_API_KEY=sk-...
AI_MODEL=gpt-4o-mini
PORT=3000
CORS_ORIGIN=http://localhost:5173
USE_MOCK=false
```

## Scripts

```bash
# Desarrollo con hot-reload
npm run start:dev

# Build de producción
npm run build

# Producción
npm run start:prod

# Tests
npm run test

# Lint
npm run lint
```

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/generate-ui` | Genera UI desde prompt |
| POST | `/api/generate-ui/regenerate` | Regenera con variación |
| GET | `/api/generate-ui/history` | Historial de generaciones |
| GET | `/api/generate-ui/history/:id` | Obtener generación por ID |
| POST | `/api/sandbox/render` | Compila TSX a HTML sandbox |
| GET | `/api/docs` | Swagger UI |

## Arquitectura Multi-Agente

```
User Prompt
    ↓
AgentOrchestrator
    ↓
┌─────────────────┐
│ Frontend Agent  │ → Genera TSX con IA
└─────────────────┘
    ↓
┌─────────────────┐
│ Backend Agent   │ → Detecta necesidad de backend
└─────────────────┘
    ↓
┌─────────────────┐
│ QA Agent        │ → Valida seguridad y sintaxis
└─────────────────┘
    ↓
┌─────────────────┐
│ Sandbox Agent   │ → Prepara HTML para iframe
└─────────────────┘
    ↓
Response (code + compiledHtml)
```

## Seguridad

- El QA Agent detecta patrones peligrosos (`eval`, `fetch`, `localStorage`, etc.)
- El código se renderiza en iframe aislado (sin acceso al DOM padre)
- No se ejecuta JavaScript arbitrario del usuario
- La API key de IA nunca se expone al frontend

## Limitaciones Conocidas

- El Sandbox Agent usa regex simple para transformar TSX a HTML (no es un parser completo)
- El historial se mantiene en memoria (se pierde al reiniciar)
- El QA Agent no corrige automáticamente todo el código inválido

## Mejoras Futuras

- Integrar Babel/SWC para compilar TSX correctamente
- Agregar base de datos (SQLite/PostgreSQL) para persistencia
- Soporte para múltiples proveedores de IA (Anthropic, Gemini, Groq)
- Streaming de generación en tiempo real
- Sandbox más aislado con Web Workers o Shadow DOM
- Tests unitarios y de integración
