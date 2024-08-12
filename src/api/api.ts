type RequestConfig = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: string;
  nextConfig?: RequestInit; // Additional config options for Next.js
};

const apiConfig = (
  customHeaders?: Record<string, string>,
  nextConfig?: RequestInit,
) => ({
  headers: {
    'Content-Type': 'application/json',
    ...customHeaders, // Merge custom headers with default headers
  },
  nextConfig: {
    ...nextConfig, // Include Next.js specific options like caching, revalidation, etc.
  },
});

const api = {
  request: async (url: string, config: RequestConfig) => {
    try {
      const { headers, nextConfig } = apiConfig(
        config.headers,
        config.nextConfig,
      );
      const response = await fetch(url, {
        ...nextConfig, // Apply Next.js specific config (caching, revalidate, etc.)
        method: config.method,
        headers: headers,
        body: config.body,
      });
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`Fetch ${config.method} Error:`, error);
      throw error;
    }
  },

  get: (
    url: string,
    params: Record<string, any> = {},
    headers?: Record<string, string>,
    nextConfig?: RequestInit,
  ) => {
    const queryString = Object.keys(params)
      .map(
        (key) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`,
      )
      .join('&');
    return api.request(`${url}?${queryString}`, {
      method: 'GET',
      headers,
      nextConfig,
    });
  },

  post: (
    url: string,
    data: Record<string, any> = {},
    headers?: Record<string, string>,
    nextConfig?: RequestInit,
  ) => {
    return api.request(url, {
      method: 'POST',
      body: JSON.stringify(data),
      headers,
      nextConfig,
    });
  },

  put: (
    url: string,
    data: Record<string, any> = {},
    headers?: Record<string, string>,
    nextConfig?: RequestInit,
  ) => {
    return api.request(url, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers,
      nextConfig,
    });
  },

  delete: (
    url: string,
    headers?: Record<string, string>,
    nextConfig?: RequestInit,
  ) => {
    return api.request(url, { method: 'DELETE', headers, nextConfig });
  },

  patch: (
    url: string,
    data: Record<string, any> = {},
    headers?: Record<string, string>,
    nextConfig?: RequestInit,
  ) => {
    return api.request(url, {
      method: 'PATCH',
      body: JSON.stringify(data),
      headers,
      nextConfig,
    });
  },
};

export default api;
