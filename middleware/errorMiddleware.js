export const error = async (error, req, res, next) => {
  const isProd = false;
  res.status(error.status || 500).json({
    status: error.status,
    error_name: error.name,
    error_code: error.code,
    message: isProd ? 'Something went wrong!' : error.message,
  });
}