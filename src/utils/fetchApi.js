/**
 * Fetch API wrapper with error handling
 * @param {string} url - The URL to fetch
 * @param {RequestInit & { timeout?: number }} options - Fetch options with optional timeout
 * @returns {Promise<{ data?: any, error?: string, status: number, ok: boolean }>}
 */

export const BASE_API_URL = "https://reqres.in/api";
export async function fetchAPI(url, options = {}) {
  const { timeout = false, ...fetchOptions } = options;

  try {
    const controller = fetchOptions.signal ? fetchOptions.signal : new AbortController();
    const timeoutId = timeout && setTimeout(() => controller.abort(), timeout);
    fetchOptions.headers['x-api-key'] = "reqres-free-v1";
    const response = await fetch(`${BASE_API_URL}${url}`, {
      ...fetchOptions,
      signal: controller.signal,
    });

    timeout && clearTimeout(timeoutId);

    // Try to parse as JSON, fallback to text
    let data;
    const contentType = response.headers.get('content-type');
    
    if (contentType?.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      return {
        error: `Error: ${response.status} ${response.statusText}`,
        status: response.status,
        data,
      };
    }

    return {
      data,
      status: response.status,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

    return {
      error: errorMessage,
      status: 0,
    };
  }
}
