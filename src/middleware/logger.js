const logger = (req, res, next) => {
  const startTime = Date.now();

  res.on("finish", () => {
    const executionTime = Date.now() - startTime;
    const timestamp = new Date().toISOString();

    console.log(
      `${timestamp} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${executionTime}ms`
    );
  });

  next();
};

module.exports = logger;
