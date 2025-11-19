module.exports.validateName = (req, res, next) => {
  const { name } = req.body || {};
  if (typeof name !== 'string') return res.status(400).json({ code: 'INVALID_TYPE', message: 'name must be a string' });

  const trimmed = name.trim();
  if (trimmed.length === 0 || trimmed.length > 200) return res.status(400).json({ code: 'INVALID_LENGTH', message: 'name length invalid' });

  // disallow control characters
  if (/[\x00-\x1F]/.test(name)) return res.status(400).json({ code: 'INVALID_CHARS', message: 'name contains invalid characters' });

  next();
};
