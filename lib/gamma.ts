/**
 * Gamma API Client
 * Handles communication with Gamma's Generate API
 */

export interface GammaGenerateRequest {
  inputText: string;
  format?: 'presentation' | 'document' | 'social';
  textMode?: 'generate' | 'condense' | 'preserve';
  themeName?: string;
  numCards?: number;
  cardSplit?: 'auto' | 'inputTextBreaks';
  imageOptions?: {
    source?: 'aiGenerated' | 'unsplash' | 'pictographic' | 'giphy' | 'webAllImages' | 'webFreeToUse' | 'webFreeToUseCommercially' | 'placeholder' | 'noImages';
    style?: string;
    model?: string;
  };
}

export interface GammaGenerateResponse {
  generationId: string;
  status?: 'pending' | 'processing' | 'completed' | 'failed';
  gammaUrl?: string;
  error?: string;
  credits?: {
    deducted: number;
    remaining: number;
  };
}

/**
 * Generate a Gamma document
 */
export async function generateGammaDocument(
  request: GammaGenerateRequest
): Promise<GammaGenerateResponse> {
  const apiKey = process.env.GAMMA_API_KEY;
  const apiUrl = process.env.GAMMA_API_URL || 'https://public-api.gamma.app/v0.2/generations';

  if (!apiKey) {
    throw new Error('GAMMA_API_KEY is not configured');
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'X-API-KEY': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gamma API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Poll for generation status
 */
export async function checkGenerationStatus(
  generationId: string
): Promise<GammaGenerateResponse> {
  const apiKey = process.env.GAMMA_API_KEY;
  const apiUrl = process.env.GAMMA_API_URL || 'https://public-api.gamma.app/v0.2/generations';

  if (!apiKey) {
    throw new Error('GAMMA_API_KEY is not configured');
  }

  const response = await fetch(`${apiUrl}/${generationId}`, {
    method: 'GET',
    headers: {
      'X-API-KEY': apiKey,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gamma API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data;
}
