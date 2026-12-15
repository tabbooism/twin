export interface GenerateContentPayload {
  model?: string;
  contents: string;
  config?: Record<string, unknown>;
}

export async function generateGeminiContent(
  payload: GenerateContentPayload
): Promise<{ text: string }> {
  const res = await fetch('/api/gemini/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed with status ${res.status}`) as Error & {
      status?: number;
    };
    err.status = res.status;
    throw err;
  }

  return { text: data?.text || '' };
}
