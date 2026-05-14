import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

export interface AiCompletionOptions {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AiCompletionResult {
  content: string;
  tokensUsed?: number;
  model: string;
  provider: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI | null = null;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('AI_API_KEY');
    const provider = this.configService.get<string>('AI_PROVIDER', 'openai');
    
    if (apiKey && apiKey !== 'your_api_key_here') {
      const baseURL = provider === 'kimi' 
        ? 'https://api.moonshot.cn/v1' 
        : undefined;
      
      this.openai = new OpenAI({ apiKey, baseURL });
      this.logger.log(`AI service configured with provider: ${provider}`);
    } else {
      this.logger.warn('AI_API_KEY not configured. AI service will use mock mode.');
    }
  }

  async generateCompletion(options: AiCompletionOptions): Promise<AiCompletionResult> {
    const useMock = this.configService.get<string>('USE_MOCK') === 'true' || !this.openai;

    if (useMock) {
      this.logger.log('Using mock AI completion');
      return this.mockCompletion(options);
    }

    const model = this.configService.get<string>('AI_MODEL', 'gpt-4o-mini');
    const provider = this.configService.get<string>('AI_PROVIDER', 'openai');

    try {
      const response = await this.openai!.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: options.systemPrompt },
          { role: 'user', content: options.userPrompt },
        ],
        temperature: options.temperature ?? 0.7,
        max_tokens: options.maxTokens ?? 4096,
      });

      const content = response.choices[0]?.message?.content || '';
      const tokensUsed = response.usage?.total_tokens;

      return {
        content,
        tokensUsed,
        model,
        provider,
      };
    } catch (error: any) {
      const autoFallback = this.configService.get<string>('AUTO_FALLBACK_TO_MOCK') === 'true';
      const errorStatus = error?.status || error?.statusCode || error?.error?.status;
      const errorMessage = error?.message || error?.error?.message || String(error);
      const isAuthError = errorStatus === 401 || errorStatus === 403 || errorMessage?.includes('401') || errorMessage?.includes('Invalid Authentication') || errorMessage?.includes('invalid_authentication');
      
      if (autoFallback) {
        this.logger.warn(`AI call failed (${errorStatus || 'unknown'}), falling back to mock mode. Error: ${errorMessage}`);
        return this.mockCompletion(options);
      }
      
      this.logger.error('AI completion failed', error);
      throw new Error(`AI generation failed: ${errorMessage}`);
    }
  }

  private mockCompletion(options: AiCompletionOptions): AiCompletionResult {
    const prompt = options.userPrompt.toLowerCase();
    let mockCode = '';

    if (prompt.includes('pricing')) {
      mockCode = this.getMockPricingCode();
    } else if (prompt.includes('event') || prompt.includes('meetup')) {
      mockCode = this.getMockEventCode();
    } else {
      mockCode = this.getMockLandingCode();
    }

    return {
      content: mockCode,
      tokensUsed: 1024,
      model: 'mock-model',
      provider: 'mock',
    };
  }

  private getMockLandingCode(): string {
    return `export default function GeneratedPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-cyan-300">
          AI Course
        </p>
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight">
          AI for Entrepreneurs
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Learn how to use artificial intelligence to grow your business,
          automate tasks and make better decisions.
        </p>
        <div className="mt-8 flex gap-4">
          <button className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950">
            Start learning
          </button>
          <button className="rounded-xl border border-slate-700 px-5 py-3 font-semibold">
            View curriculum
          </button>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">What you will learn</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 p-6">
            <h3 className="text-xl font-semibold text-cyan-300">Automation</h3>
            <p className="mt-2 text-slate-400">Automate repetitive tasks with AI workflows.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 p-6">
            <h3 className="text-xl font-semibold text-cyan-300">Data Analysis</h3>
            <p className="mt-2 text-slate-400">Make data-driven decisions faster.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 p-6">
            <h3 className="text-xl font-semibold text-cyan-300">Growth</h3>
            <p className="mt-2 text-slate-400">Scale your business with intelligent tools.</p>
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-800 py-10 text-center text-slate-500">
        <p>© 2026 AI Course. All rights reserved.</p>
      </footer>
    </main>
  );
}`;
  }

  private getMockPricingCode(): string {
    return `export default function PricingPage() {
  const plans = [
    { name: 'Starter', price: '$9', features: ['1 user', 'Basic analytics', 'Email support'] },
    { name: 'Pro', price: '$29', features: ['5 users', 'Advanced analytics', 'Priority support', 'API access'] },
    { name: 'Enterprise', price: '$99', features: ['Unlimited users', 'Custom analytics', 'Dedicated support', 'SLA'] },
  ];

  return (
    <main className="min-h-screen bg-white py-20">
      <section className="mx-auto max-w-6xl px-6">
        <h1 className="text-center text-4xl font-bold text-slate-900">Pricing</h1>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className="rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">{plan.name}</h2>
              <p className="mt-4 text-4xl font-bold text-slate-900">{plan.price}<span className="text-lg font-normal text-slate-500">/mo</span></p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center text-slate-600">
                    <span className="mr-2 text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="mt-8 w-full rounded-xl bg-slate-900 py-3 font-semibold text-white">
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}`;
  }

  private getMockEventCode(): string {
    return `export default function EventPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 text-white">
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-purple-300">
          Technology Meetup
        </p>
        <h1 className="text-5xl font-bold">Artificial Intelligence 2026</h1>
        <p className="mt-6 text-xl text-purple-200">Join us for an evening of talks, networking and demos.</p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="rounded-xl bg-purple-400 px-6 py-3 font-semibold text-purple-950">
            Register Now
          </button>
          <button className="rounded-xl border border-purple-400 px-6 py-3 font-semibold">
            View Agenda
          </button>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="text-2xl font-bold">Speakers</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl bg-white/10 p-6 backdrop-blur">
            <h3 className="text-lg font-semibold">Dr. Ana Torres</h3>
            <p className="text-purple-200">AI Research Lead</p>
          </div>
          <div className="rounded-xl bg-white/10 p-6 backdrop-blur">
            <h3 className="text-lg font-semibold">Carlos Ruiz</h3>
            <p className="text-purple-200">ML Engineer</p>
          </div>
        </div>
      </section>
    </main>
  );
}`;
  }
}
