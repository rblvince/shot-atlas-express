function notFound(req, res, next) {
  res.status(404).json({ error: 'Not found', status: 404 });
}

export default notFound;
