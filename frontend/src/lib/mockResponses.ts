import type { MockResponse } from '../types';

const landingPageCode = `export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="font-bold text-xl text-neutral-900">Brand</div>
        <div className="hidden md:flex items-center gap-8 text-sm text-neutral-600">
          <a href="#" className="hover:text-neutral-900 transition">Producto</a>
          <a href="#" className="hover:text-neutral-900 transition">Características</a>
          <a href="#" className="hover:text-neutral-900 transition">Precios</a>
        </div>
        <button className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition">
          Empezar
        </button>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 lg:py-32 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <span className="inline-block px-3 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-full mb-6">
            Nuevo lanzamiento v2.0
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.1]">
            Construye algo increíble
          </h1>
          <p className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-xl">
            La plataforma todo-en-uno para crear, desplegar y escalar tus proyectos web sin complicaciones.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button className="px-6 py-3 bg-neutral-900 text-white font-medium rounded-xl hover:bg-neutral-800 transition">
              Empezar gratis
            </button>
            <button className="px-6 py-3 border border-neutral-200 text-neutral-900 font-medium rounded-xl hover:bg-neutral-50 transition">
              Ver demo
            </button>
          </div>
          <div className="mt-12 flex items-center gap-4 text-sm text-neutral-500">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-neutral-200 border-2 border-white" />
              ))}
            </div>
            <p>+2,000 desarrolladores confían en nosotros</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-neutral-900">Todo lo que necesitas</h2>
            <p className="mt-4 text-neutral-600">Herramientas potentes para llevar tus ideas al siguiente nivel.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Rápido', desc: 'Despliegue en segundos con infraestructura global.' },
              { title: 'Seguro', desc: 'Protección enterprise con certificados SSL automáticos.' },
              { title: 'Escalable', desc: 'Crece sin límites con auto-scaling inteligente.' },
            ].map(f => (
              <div key={f.title} className="bg-white p-8 rounded-2xl border border-neutral-100">
                <div className="w-10 h-10 bg-neutral-900 rounded-lg mb-4" />
                <h3 className="font-semibold text-neutral-900">{f.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto bg-neutral-900 rounded-3xl p-12 lg:p-16 text-center">
          <h2 className="text-3xl font-bold text-white">¿Listo para comenzar?</h2>
          <p className="mt-4 text-neutral-400 max-w-lg mx-auto">
            Únete a miles de desarrolladores que ya están construyendo el futuro.
          </p>
          <button className="mt-8 px-8 py-3 bg-white text-neutral-900 font-medium rounded-xl hover:bg-neutral-100 transition">
            Crear cuenta gratuita
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>© 2026 Brand. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-900 transition">Privacidad</a>
            <a href="#" className="hover:text-neutral-900 transition">Términos</a>
            <a href="#" className="hover:text-neutral-900 transition">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}`;

const pricingPageCode = `export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '$9',
      period: '/mes',
      description: 'Perfecto para proyectos personales.',
      features: ['1 proyecto', '5GB almacenamiento', 'Soporte por email', 'Analytics básico'],
      cta: 'Elegir Starter',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/mes',
      description: 'Para equipos en crecimiento.',
      features: ['10 proyectos', '50GB almacenamiento', 'Soporte prioritario', 'Analytics avanzado', 'API access', 'Custom domains'],
      cta: 'Elegir Pro',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: '/mes',
      description: 'Para organizaciones grandes.',
      features: ['Proyectos ilimitados', 'Almacenamiento ilimitado', 'Soporte dedicado 24/7', 'SLA garantizado', 'SSO', 'Audit logs'],
      cta: 'Contactar ventas',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-neutral-900">Precios simples</h1>
          <p className="mt-4 text-neutral-600">Elige el plan que mejor se adapte a tus necesidades.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={\`relative bg-white rounded-2xl p-8 border \${
                plan.popular ? 'border-neutral-900 shadow-lg' : 'border-neutral-200'
              }\`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-neutral-900 text-white text-xs font-medium rounded-full">
                  Más popular
                </span>
              )}
              <h3 className="font-semibold text-neutral-900">{plan.name}</h3>
              <p className="mt-2 text-sm text-neutral-500">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-neutral-900">{plan.price}</span>
                <span className="text-neutral-500">{plan.period}</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-neutral-600">
                    <svg className="w-4 h-4 text-neutral-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={\`mt-8 w-full py-2.5 rounded-xl font-medium transition \${
                  plan.popular
                    ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                    : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                }\`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`;

const contactFormCode = `export default function ContactForm() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Contáctanos</h1>
          <p className="mt-2 text-neutral-600">Envíanos un mensaje y te responderemos en menos de 24 horas.</p>
        </div>

        <form className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Nombre</label>
              <input
                type="text"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 outline-none transition text-sm"
                placeholder="Juan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Apellido</label>
              <input
                type="text"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 outline-none transition text-sm"
                placeholder="Pérez"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 outline-none transition text-sm"
              placeholder="juan@ejemplo.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Asunto</label>
            <select className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 outline-none transition text-sm bg-white">
              <option>Consulta general</option>
              <option>Soporte técnico</option>
              <option>Ventas</option>
              <option>Otro</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Mensaje</label>
            <textarea
              rows={4}
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 outline-none transition text-sm resize-none"
              placeholder="¿En qué podemos ayudarte?"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-neutral-900 text-white font-medium rounded-xl hover:bg-neutral-800 transition"
          >
            Enviar mensaje
          </button>
        </form>
      </div>
    </div>
  );
}`;

const portfolioCode = `export default function Portfolio() {
  const projects = [
    { title: 'E-commerce Redesign', category: 'Diseño UI', year: '2026' },
    { title: 'Finance Dashboard', category: 'Producto', year: '2025' },
    { title: 'Travel App', category: 'Mobile', year: '2025' },
    { title: 'Brand Identity', category: 'Branding', year: '2024' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="px-6 py-20 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 tracking-tight">
              Alex Rivera
            </h1>
            <p className="mt-4 text-lg text-neutral-600 max-w-md">
              Diseñador y desarrollador especializado en crear experiencias digitales memorables.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-xl hover:bg-neutral-800 transition">
              Descargar CV
            </button>
            <button className="px-5 py-2.5 border border-neutral-200 text-neutral-900 text-sm font-medium rounded-xl hover:bg-white transition">
              Contactar
            </button>
          </div>
        </div>
      </header>

      {/* Projects Grid */}
      <section className="px-6 pb-20 max-w-5xl mx-auto">
        <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-8">Proyectos seleccionados</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-neutral-200 transition cursor-pointer"
            >
              <div className="aspect-[4/3] bg-neutral-100 group-hover:bg-neutral-200 transition" />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-neutral-900">{project.title}</h3>
                  <span className="text-xs text-neutral-500">{project.year}</span>
                </div>
                <p className="mt-1 text-sm text-neutral-500">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-neutral-200">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>© 2026 Alex Rivera</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-900 transition">Twitter</a>
            <a href="#" className="hover:text-neutral-900 transition">LinkedIn</a>
            <a href="#" className="hover:text-neutral-900 transition">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
}`;

export const getMockResponse = (message: string): MockResponse => {
  const lower = message.toLowerCase();

  if (lower.includes('precio') || lower.includes('pricing') || lower.includes('plan')) {
    return {
      message: 'He generado una página de precios con 3 planes (Starter, Pro, Enterprise). Incluye badges, listas de características y CTAs. Puedes expandir la vista previa para ver el resultado.',
      code: pricingPageCode,
    };
  }

  if (lower.includes('contacto') || lower.includes('formulario') || lower.includes('form') || lower.includes('contact')) {
    return {
      message: 'Aquí tienes un formulario de contacto elegante con campos de nombre, email, asunto y mensaje. Usa bordes sutiles y focus states claros.',
      code: contactFormCode,
    };
  }

  if (lower.includes('portfolio') || lower.includes('personal') || lower.includes('cv') || lower.includes('perfil')) {
    return {
      message: 'He creado un portfolio minimalista con grid de proyectos, header con CTA y footer social. Los colores neutros resaltan el contenido visual.',
      code: portfolioCode,
    };
  }

  // Default landing page
  return {
    message: 'He generado una landing page completa con navbar, hero section, características, CTA y footer. Está diseñada con una paleta de colores neutros profesional. Puedes alternar entre la vista previa y el código.',
    code: landingPageCode,
  };
};
