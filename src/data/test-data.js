const TestUsers = {
  standardUser: {
    email: 'huntflow-test-01',
    password: '159753CFThn',
    firstName: 'John',
    lastName: 'Doe'
  },
  adminUser: {
    email: 'admin@example.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User'
  },
  lockedUser: {
    email: 'locked@example.com',
    password: 'locked123',
    firstName: 'Locked',
    lastName: 'User'
  }
};

const TestProducts = {
  backpack: {
    id: '1',
    name: 'Backpack',
    price: 29.99,
    category: 'Travel'
  },
  jacket: {
    id: '2',
    name: 'Jacket',
    price: 49.99,
    category: 'Clothing'
  }
};

module.exports = {
  TestUsers,
  TestProducts
};