export class GeneratedUi {
  id: string;
  prompt: string;
  code: string;
  compiledHtml?: string;
  metadata: {
    model: string;
    provider: string;
    agentChain: string[];
    tokensUsed?: number;
    generationTimeMs: number;
  };
  createdAt: Date;
}
