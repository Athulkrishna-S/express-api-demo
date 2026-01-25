// In-memory storage for demo purposes
let user_list = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

export const getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    count: user_list.length,
    data: user_list
  });
};

export const createUser = (req, res) => {
  const { name, email } = req.body;

  // Basic validation
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both name and email'
    });
  }

  // Create new user
  const newUser = {
    id: user_list.length + 1,
    name,
    email
  };

  user_list.push(newUser);

  res.status(201).json({
    success: true,
    data: newUser
  });
};

