import { useState, useEffect, useRef, useCallback } from 'react';
import { Eye, Code, Copy, Check, Maximize2, Minimize2, AlertTriangle, RefreshCw } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/themes/prism-tomorrow.css';

interface CodePreviewProps {
  code: string;
  messageId: string;
  onRegenerate?: () => void;
}

export function CodePreview({ code, messageId, onRegenerate }: CodePreviewProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const codeRef = useRef<HTMLPreElement>(null);

  const generatePreviewHTML = useCallback((componentCode: string) => {
    // Robust sanitization for iframe rendering
    let sanitized = componentCode;
    
    // 1. Remove all import lines
    sanitized = sanitized.split('\n').filter(line => !line.trim().startsWith('import ')).join('\n');
    
    // 2. Find the exported component name
    let componentName: string | null = null;
    
    const defaultFuncMatch = sanitized.match(/export\s+default\s+function\s+(\w+)/);
    const defaultArrowMatch = sanitized.match(/export\s+default\s+const\s+(\w+)\s*=/);
    const exportDefaultRefMatch = sanitized.match(/export\s+default\s+(\w+)\s*;?\s*$/m);
    const namedFuncMatch = sanitized.match(/function\s+(\w+)\s*\(/);
    const arrowFuncMatch = sanitized.match(/const\s+(\w+)\s*=\s*(?:\([^)]*\)\s*=>|\(\)\s*=>)/);
    
    if (defaultFuncMatch) componentName = defaultFuncMatch[1];
    else if (defaultArrowMatch) componentName = defaultArrowMatch[1];
    else if (exportDefaultRefMatch && !exportDefaultRefMatch[1].match(/^(function|class)$/)) componentName = exportDefaultRefMatch[1];
    else if (namedFuncMatch) componentName = namedFuncMatch[1];
    else if (arrowFuncMatch) componentName = arrowFuncMatch[1];
    
    // 3. Rename component to App (safely — only whole word matches)
    if (componentName && componentName !== 'App') {
      // Replace the declaration
      sanitized = sanitized.replace(
        new RegExp(`\\bfunction\\s+${componentName}\\b`, 'g'),
        'function App'
      );
      sanitized = sanitized.replace(
        new RegExp(`\\bconst\\s+${componentName}\\s*=`, 'g'),
        'const App ='
      );
      // Replace any self-reference (e.g. <ComponentName />)
      sanitized = sanitized.replace(
        new RegExp(`<${componentName}\\b`, 'g'),
        '<App'
      );
      sanitized = sanitized.replace(
        new RegExp(`</${componentName}>`, 'g'),
        '</App>'
      );
    }
    
    // 4. Remove export keywords (but keep the declarations)
    sanitized = sanitized.replace(/export\s+default\s+function\s+/g, 'function ');
    sanitized = sanitized.replace(/export\s+default\s+const\s+/g, 'const ');
    sanitized = sanitized.replace(/export\s+default\s+\w+\s*;?\s*$/gm, '');
    sanitized = sanitized.replace(/export\s+/g, '');
    
    // 5. Strip external icon components (lucide, etc.) — replace with emoji span or nothing
    // Match self-closing capitalized components
    sanitized = sanitized.replace(/<([A-Z][a-zA-Z0-9]*)\s+[^>]*\/>/g, (match, name) => {
      // If it's a known HTML element wrapped, keep it; otherwise replace
      if (['Suspense', 'Fragment', 'StrictMode'].includes(name)) return match;
      return '<span className="inline-flex items-center justify-center w-5 h-5 text-lg">✨</span>';
    });
    // Match opening/closing capitalized components
    sanitized = sanitized.replace(/<([A-Z][a-zA-Z0-9]*)[^>]*>[\s\S]*?<\/\1>/g, (match, name) => {
      if (['Suspense', 'Fragment', 'StrictMode'].includes(name)) return match;
      return '<span className="inline-flex items-center justify-center w-5 h-5 text-lg">✨</span>';
    });

    return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Preview</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            neutral: {
              50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4',
              400: '#a3a3a3', 500: '#737373', 600: '#525252', 700: '#404040',
              800: '#262626', 900: '#171717', 950: '#0a0a0a',
            }
          }
        }
      }
    }
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', system-ui, -apple-system, sans-serif; margin: 0; padding: 0; background: #0a0a0a; }
    * { scrollbar-width: thin; scrollbar-color: #404040 #0a0a0a; }
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: #0a0a0a; }
    ::-webkit-scrollbar-thumb { background: #404040; border-radius: 4px; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script type="text/babel" data-type="module">
    try {
      ${sanitized}
      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(<App />);
    } catch (err) {
      console.error('Render error:', err);
      document.getElementById('root').innerHTML = 
        '<div style="padding:32px 24px;color:#ef4444;font-family:Inter,sans-serif;max-width:600px;margin:0 auto;">' +
        '<h3 style="font-weight:700;margin:0 0 12px;font-size:18px;color:#f87171;">⚠️ Error de renderizado</h3>' +
        '<p style="color:#a3a3a3;margin:0 0 16px;font-size:14px;">El código generado contiene errores. Aquí está el mensaje:</p>' +
        '<pre style="background:#171717;padding:16px;border-radius:12px;font-size:13px;overflow:auto;border:1px solid #262626;color:#fca5a5;line-height:1.5;">' + 
        (err.message || String(err)) + '</pre></div>';
    }
  </script>
</body>
</html>`;
  }, []);

  useEffect(() => {
    if (iframeRef.current && activeTab === 'preview') {
      setRenderError(null);
      const html = generatePreviewHTML(code);
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      iframeRef.current.src = url;

      return () => URL.revokeObjectURL(url);
    }
  }, [code, activeTab, generatePreviewHTML]);

  useEffect(() => {
    if (activeTab === 'code' && codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [activeTab, code]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleIframeError = () => {
    setRenderError('El código generado no pudo renderizarse correctamente. Puede contener errores de sintaxis o dependencias no soportadas.');
  };

  return (
    <div className={`
      mt-5 rounded-2xl overflow-hidden border border-neutral-800/60 bg-neutral-900/40 backdrop-blur-sm
      ${isExpanded ? 'fixed inset-4 z-50 shadow-2xl' : ''}
      transition-all duration-300
    `}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-neutral-900/80 border-b border-neutral-800/60">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('preview')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200
              ${activeTab === 'preview' 
                ? 'bg-neutral-800 text-white shadow-sm border border-neutral-700' 
                : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800/50'}
            `}
          >
            <Eye className="w-3.5 h-3.5" />
            Vista previa
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200
              ${activeTab === 'code' 
                ? 'bg-neutral-800 text-white shadow-sm border border-neutral-700' 
                : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800/50'}
            `}
          >
            <Code className="w-3.5 h-3.5" />
            Código
          </button>
        </div>
        
        <div className="flex items-center gap-1">
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-xl transition"
              title="Regenerar"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Regenerar
            </button>
          )}
          <button
            onClick={handleCopy}
            className="p-2 rounded-xl hover:bg-neutral-800 transition text-neutral-500 hover:text-white"
            title="Copiar código"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-xl hover:bg-neutral-800 transition text-neutral-500 hover:text-white"
            title={isExpanded ? 'Minimizar' : 'Expandir'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={`${isExpanded ? 'h-[calc(100%-56px)]' : 'h-96'} overflow-auto relative`}>
        {renderError && (
          <div className="absolute top-0 left-0 right-0 z-10 bg-red-500/10 border-b border-red-500/20 px-4 py-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <p className="text-xs text-red-300">{renderError}</p>
          </div>
        )}

        {activeTab === 'preview' ? (
          <iframe
            ref={iframeRef}
            title={`preview-${messageId}`}
            className="w-full h-full border-0 bg-neutral-950 rounded-b-2xl"
            sandbox="allow-scripts"
            onError={handleIframeError}
          />
        ) : (
          <pre className="p-5 text-sm overflow-auto bg-neutral-950 text-neutral-100 m-0">
            <code ref={codeRef} className="language-jsx">{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
