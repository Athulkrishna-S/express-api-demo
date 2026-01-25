export const getHealth = (req, res) => {
  res.status(200).json({
    status: 'DOWN',
    message: 'Server is not healthy',
    timestamp: new Date().toISOString()
  });
};

