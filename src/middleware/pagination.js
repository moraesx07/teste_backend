export function paginate(modelFunction) {
  return async (req, res, next) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    try {
      const data = await modelFunction({ limit, offset });
      res.json({ page, limit, data });
    } catch (err) {
      next(err);
    }
  };
}
