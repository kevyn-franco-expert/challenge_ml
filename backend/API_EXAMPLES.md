# API Examples - AI UI Builder Backend

Base URL: `http://localhost:3000/api` (o el puerto configurado en `.env`)

---

## 1. Generate UI

### Request

```bash
curl -X POST http://localhost:3000/api/generate-ui \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create a landing page for an AI course for entrepreneurs",
    "style": "modern dark",
    "temperature": 0.7
  }'
```

### Request Body (JSON)

```json
{
  "prompt": "Create a landing page for an AI course for entrepreneurs",
  "style": "modern dark",
  "temperature": 0.7
}
```

### Response Body (JSON) - Success

```json
{
  "id": "52f1c076-7745-4576-b984-aafed2ad667d",
  "prompt": "Create a landing page for an AI course for entrepreneurs",
  "code": "export default function GeneratedPage() {\n  return (\n    <main className=\"min-h-screen bg-slate-950 text-white\">\n      <section className=\"mx-auto max-w-5xl px-6 py-20\">\n        <p className=\"mb-4 text-sm font-semibold uppercase tracking-wide text-cyan-300\">\n          AI Course\n        </p>\n        <h1 className=\"max-w-3xl text-5xl font-bold tracking-tight\">\n          AI for Entrepreneurs\n        </h1>\n        <p className=\"mt-6 max-w-2xl text-lg text-slate-300\">\n          Learn how to use artificial intelligence to grow your business,\n          automate tasks and make better decisions.\n        </p>\n        <div className=\"mt-8 flex gap-4\">\n          <button className=\"rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950\">\n            Start learning\n          </button>\n          <button className=\"rounded-xl border border-slate-700 px-5 py-3 font-semibold\">\n            View curriculum\n          </button>\n        </div>\n      </section>\n      <section className=\"mx-auto max-w-5xl px-6 py-16\">\n        <h2 className=\"text-3xl font-bold\">What you will learn</h2>\n        <div className=\"mt-8 grid grid-cols-1 gap-6 md:grid-cols-3\">\n          <div className=\"rounded-2xl border border-slate-800 p-6\">\n            <h3 className=\"text-xl font-semibold text-cyan-300\">Automation</h3>\n            <p className=\"mt-2 text-slate-400\">Automate repetitive tasks with AI workflows.</p>\n          </div>\n          <div className=\"rounded-2xl border border-slate-800 p-6\">\n            <h3 className=\"text-xl font-semibold text-cyan-300\">Data Analysis</h3>\n            <p className=\"mt-2 text-slate-400\">Make data-driven decisions faster.</p>\n          </div>\n          <div className=\"rounded-2xl border border-slate-800 p-6\">\n            <h3 className=\"text-xl font-semibold text-cyan-300\">Growth</h3>\n            <p className=\"mt-2 text-slate-400\">Scale your business with intelligent tools.</p>\n          </div>\n        </div>\n      </section>\n      <footer className=\"border-t border-slate-800 py-10 text-center text-slate-500\">\n        <p>&#169; 2026 AI Course. All rights reserved.</p>\n      </footer>\n    </main>\n  );\n}",
  "compiledHtml": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Preview</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n  <style>\n    body { margin: 0; padding: 0; }\n  </style>\n</head>\n<body>\n  <main class=\"min-h-screen bg-slate-950 text-white\">\n      <section class=\"mx-auto max-w-5xl px-6 py-20\">\n        <p class=\"mb-4 text-sm font-semibold uppercase tracking-wide text-cyan-300\">\n          AI Course\n        </p>\n        <h1 class=\"max-w-3xl text-5xl font-bold tracking-tight\">\n          AI for Entrepreneurs\n        </h1>\n        <p class=\"mt-6 max-w-2xl text-lg text-slate-300\">\n          Learn how to use artificial intelligence to grow your business,\n          automate tasks and make better decisions.\n        </p>\n        <div class=\"mt-8 flex gap-4\">\n          <button class=\"rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950\">\n            Start learning\n          </button>\n          <button class=\"rounded-xl border border-slate-700 px-5 py-3 font-semibold\">\n            View curriculum\n          </button>\n        </div>\n      </section>\n      <section class=\"mx-auto max-w-5xl px-6 py-16\">\n        <h2 class=\"text-3xl font-bold\">What you will learn</h2>\n        <div class=\"mt-8 grid grid-cols-1 gap-6 md:grid-cols-3\">\n          <div class=\"rounded-2xl border border-slate-800 p-6\">\n            <h3 class=\"text-xl font-semibold text-cyan-300\">Automation</h3>\n            <p class=\"mt-2 text-slate-400\">Automate repetitive tasks with AI workflows.</p>\n          </div>\n          <div class=\"rounded-2xl border border-slate-800 p-6\">\n            <h3 class=\"text-xl font-semibold text-cyan-300\">Data Analysis</h3>\n            <p class=\"mt-2 text-slate-400\">Make data-driven decisions faster.</p>\n          </div>\n          <div class=\"rounded-2xl border border-slate-800 p-6\">\n            <h3 class=\"text-xl font-semibold text-cyan-300\">Growth</h3>\n            <p class=\"mt-2 text-slate-400\">Scale your business with intelligent tools.</p>\n          </div>\n        </div>\n      </section>\n      <footer class=\"border-t border-slate-800 py-10 text-center text-slate-500\">\n        <p>&#169; 2026 AI Course. All rights reserved.</p>\n      </footer>\n    </main>\n</body>\n</html>",
  "metadata": {
    "model": "mock-model",
    "provider": "mock",
    "agentChain": [
      "frontend-agent",
      "backend-agent",
      "qa-agent",
      "sandbox-agent"
    ],
    "tokensUsed": 1024,
    "generationTimeMs": 3420
  },
  "createdAt": "2026-05-13T16:00:00.000Z"
}
```

### Response Body (JSON) - Error (Empty Prompt)

```json
{
  "statusCode": 400,
  "timestamp": "2026-05-13T21:30:00.000Z",
  "message": "Prompt cannot be empty",
  "error": "Bad Request"
}
```

---

## 2. Regenerate UI

### Request

```bash
curl -X POST http://localhost:3000/api/generate-ui/regenerate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create a landing page for an AI course for entrepreneurs",
    "variationHint": "Make it more minimalist with purple accents"
  }'
```

### Request Body (JSON)

```json
{
  "prompt": "Create a landing page for an AI course for entrepreneurs",
  "variationHint": "Make it more minimalist with purple accents"
}
```

### Response Body (JSON)

Same format as **Generate UI** response. Returns a new generation with a different variation.

---

## 3. Get History

### Request

```bash
curl -X GET http://localhost:3000/api/generate-ui/history
```

### Response Body (JSON)

```json
[
  {
    "id": "52f1c076-7745-4576-b984-aafed2ad667d",
    "prompt": "Create a landing page for an AI course for entrepreneurs",
    "code": "export default function GeneratedPage() { ... }",
    "compiledHtml": "<!DOCTYPE html>...",
    "metadata": {
      "model": "mock-model",
      "provider": "mock",
      "agentChain": ["frontend-agent", "backend-agent", "qa-agent", "sandbox-agent"],
      "tokensUsed": 1024,
      "generationTimeMs": 3420
    },
    "createdAt": "2026-05-13T16:00:00.000Z"
  },
  {
    "id": "acd25980-64d8-4875-878a-1a6413f48946",
    "prompt": "Create a pricing section for a SaaS product with three plans",
    "code": "export default function PricingPage() { ... }",
    "compiledHtml": "<!DOCTYPE html>...",
    "metadata": {
      "model": "mock-model",
      "provider": "mock",
      "agentChain": ["frontend-agent", "backend-agent", "qa-agent", "sandbox-agent"],
      "tokensUsed": 1024,
      "generationTimeMs": 1500
    },
    "createdAt": "2026-05-13T16:05:00.000Z"
  }
]
```

---

## 4. Get History by ID

### Request

```bash
curl -X GET http://localhost:3000/api/generate-ui/history/52f1c076-7745-4576-b984-aafed2ad667d
```

### Response Body (JSON) - Found

```json
{
  "id": "52f1c076-7745-4576-b984-aafed2ad667d",
  "prompt": "Create a landing page for an AI course for entrepreneurs",
  "code": "export default function GeneratedPage() { ... }",
  "compiledHtml": "<!DOCTYPE html>...",
  "metadata": {
    "model": "mock-model",
    "provider": "mock",
    "agentChain": ["frontend-agent", "backend-agent", "qa-agent", "sandbox-agent"],
    "tokensUsed": 1024,
    "generationTimeMs": 3420
  },
  "createdAt": "2026-05-13T16:00:00.000Z"
}
```

### Response Body (JSON) - Not Found

```json
null
```

---

## 5. Sandbox Render

### Request

```bash
curl -X POST http://localhost:3000/api/sandbox/render \
  -H "Content-Type: application/json" \
  -d '{
    "code": "export default function TestPage() { return (<main className=\\\"min-h-screen bg-blue-500 text-white p-10\\\"><h1>Hello World</h1></main>); }",
    "containerId": "test-123"
  }'
```

### Request Body (JSON)

```json
{
  "code": "export default function TestPage() { return (<main className=\"min-h-screen bg-blue-500 text-white p-10\"><h1>Hello World</h1></main>); }",
  "containerId": "test-123"
}
```

### Response Body (JSON)

```json
{
  "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Sandbox Preview</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n  <style>\n    body { margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }\n    * { box-sizing: border-box; }\n  </style>\n</head>\n<body>\n  <main class=\"min-h-screen bg-blue-500 text-white p-10\"><h1>Hello World</h1></main>\n</body>\n</html>",
  "containerId": "test-123"
}
```

---

## 6. Error Response Format

All errors follow this structure:

```json
{
  "statusCode": 500,
  "timestamp": "2026-05-13T21:30:00.000Z",
  "message": "UI generation failed: AI generation failed: ...",
  "error": "Internal Server Error"
}
```

Common status codes:
- `400` - Bad Request (empty prompt, invalid DTO)
- `404` - Not Found (endpoint doesn't exist)
- `500` - Internal Server Error (AI failure, etc.)
