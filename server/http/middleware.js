export const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
export const invalid = (res, msg) => res.status(400).json({
  error: msg
});
export function notFound(req, res) {
  res.status(404).json({
    error: 'Endpoint not found.'
  });
}
export function handleError(err, req, res, next) {
  console.error(err.message);
  res.status(500).json({
    error: 'Request failed. Check the local server configuration.'
  });
}
