export const getHealth = (req, res) => {
  res.status(200).json({
    status: 'DOWN',
    message: 'Server is down',
    timestamp: new Date().toISOString()
  });
};

