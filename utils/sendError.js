const sendError = (res, status, message) =>
  res.status(status).json({ error: message, status });

export default sendError;
