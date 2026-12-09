function errorsHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ error: 'Internal server error', status: 500 });
}

export default errorsHandler;
