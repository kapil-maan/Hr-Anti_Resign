export const request = async (path, method = 'GET', body) => {
  const r = await fetch('/api' + path, {
    method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const result = await r.json();
  if (!r.ok) throw Error(result.error || 'Request failed');
  return result;
};
