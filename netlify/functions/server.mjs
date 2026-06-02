import server from '../../dist/server/server.js';

/**
 * Netlify Function v2 — receives a Web API Request, passes it directly
 * to TanStack Start's SSR fetch handler, and returns its Web API Response.
 */
export default async (request) => {
  return server.fetch(request);
};

export const config = {
  path: '/*',
};
