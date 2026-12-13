export const AI_INTERNAL_CONFIG =
  Symbol('ECOROSE_AI_INTERNAL_CONFIG');

export interface AiInternalConfig {
  enabled: boolean;
  provider: 'mock' | 'gemini';
  token: string;
  apiKey: string;
  model: string;
}

export function resolveAiInternalConfig(
  read: (name: string) => unknown,
): AiInternalConfig {
  const enabledFlag = String(
    read('AI_INTERNAL_ENABLED') ?? 'false',
  );

  if (!['true', 'false'].includes(enabledFlag)) {
    throw new Error('Invalid AI_INTERNAL_ENABLED');
  }

  const enabled = enabledFlag === 'true';

  const environment = String(
    read('NODE_ENV') ?? 'development',
  );

  const provider = String(
    read('AI_PROVIDER') ?? 'mock',
  );

  if (provider !== 'mock' && provider !== 'gemini') {
    throw new Error('Invalid AI_PROVIDER');
  }

  if (enabled && !['development', 'test'].includes(environment)) {
    throw new Error('Internal AI forbidden outside development or test');
  }

  const token = String(read('AI_INTERNAL_TOKEN') ?? '');

  const apiKey = String(read('GEMINI_API_KEY') ?? '');

  const model = String(
    read('ECOROSE_GEMINI_MODEL') ??
    'gemini-3.1-flash-lite',
  );

  if (enabled && !/^[a-f0-9]{64}$/.test(token)) {
    throw new Error('Invalid AI_INTERNAL_TOKEN');
  }

  if (enabled && provider === 'gemini') {
    if (!apiKey || /\s/.test(apiKey)) {
      throw new Error('Invalid GEMINI_API_KEY');
    }

    if (model !== 'gemini-3.1-flash-lite') {
      throw new Error('Gemini model not authorized');
    }
  }

  return Object.freeze({
    enabled,
    provider: enabled ? provider : 'mock',
    token: enabled ? token : '',
    apiKey:
      enabled && provider === 'gemini'
        ? apiKey
        : '',
    model,
  });
}
