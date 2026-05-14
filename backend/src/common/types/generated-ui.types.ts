export interface GeneratedUiResponse {
  id: string;
  prompt: string;
  code: string;
  compiledHtml?: string;
  metadata: GenerationMetadata;
  createdAt: string;
}

export interface GenerationMetadata {
  model: string;
  provider: string;
  agentChain: string[];
  tokensUsed?: number;
  generationTimeMs: number;
}

export interface AgentResult {
  agentName: string;
  success: boolean;
  output: string;
  errors?: string[];
  warnings?: string[];
}

export interface SandboxRenderPayload {
  html: string;
  css?: string;
  js?: string;
  containerId: string;
}
