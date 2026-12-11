const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/+$/, '')

export async function submitContact(payload) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Could not reach the studio API. Please check your connection and try again.')
  }

  let body = null
  try {
    body = await response.json()
  } catch {
    // Non-JSON response (proxy error, etc.)
  }

  if (!response.ok) {
    const message =
      body?.error?.details?.[0]?.message ||
      body?.error?.message ||
      `Submission failed (HTTP ${response.status}). Please try again.`
    throw new Error(message)
  }

  return body
}
