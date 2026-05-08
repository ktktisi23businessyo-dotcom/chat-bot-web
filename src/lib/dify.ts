const EDGE_FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/dify-chat`;

const HEADERS = {
  Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

export interface DifyChatResponse {
  answer: string;
  conversation_id: string;
  message_id: string;
}

export async function sendMessage(
  query: string,
  conversationId: string = '',
  userId: string = 'web-user'
): Promise<DifyChatResponse> {
  const response = await fetch(EDGE_FUNCTION_URL, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      query,
      conversation_id: conversationId,
      user: userId,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.details || error.error || 'Failed to send message');
  }

  return response.json();
}
