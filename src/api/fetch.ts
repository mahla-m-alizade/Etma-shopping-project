type RequestConfig = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: string;
  nextConfig?: RequestInit; 
};

const apiConfig = (
  customHeaders?: Record<string, string>,
  nextConfig?: RequestInit,
) => ({
  headers: {
    'Content-Type': 'application/json',
    ...customHeaders,
  },
  nextConfig: {
    ...nextConfig,
  },
});

export const request = async (url: string, config: RequestConfig) => {
  try {
    const { headers, nextConfig } = apiConfig(
      config.headers,
      config.nextConfig,
    );
    const response = await fetch(url, {
      ...nextConfig,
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
}

export const get = (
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
  return request(`${url}?${queryString}`, {
    method: 'GET',
    headers,
    nextConfig,
  });
}

export const post = (
  url: string,
  data: Record<string, any> = {},
  headers?: Record<string, string>,
  nextConfig?: RequestInit,
) => {
  return request(url, {
    method: 'POST',
    body: JSON.stringify(data),
    headers,
    nextConfig,
  });
}

export const put = (
  url: string,
  data: Record<string, any> = {},
  headers?: Record<string, string>,
  nextConfig?: RequestInit,
) => {
  return request(url, {
    method: 'PUT',
    body: JSON.stringify(data),
    headers,
    nextConfig,
  });
}

export const patch = (
  url: string,
  data: Record<string, any> = {},
  headers?: Record<string, string>,
  nextConfig?: RequestInit,
) => {
  return request(url, {
    method: 'PATCH',
    body: JSON.stringify(data),
    headers,
    nextConfig,
  });
}