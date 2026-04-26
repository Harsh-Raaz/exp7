const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json()); // JSON parse karega
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// In-memory products
let products = [
  { id: 1, name: 'Laptop', price: 1000 },
  { id: 2, name: 'Phone', price: 500 }
];

// Root route
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

// GET + POST
app.route('/products')
  .get((req, res) => {
    res.json(products);
  })
  .post((req, res) => {
    const newProduct = {
      id: products.length + 1,
      ...req.body
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
  });

// GET by id, PUT, DELETE
app.route('/products/:id')
  .get((req, res) => {
    const product = products.find(p => p.id === +req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).send('Product not found');
    }
  })
  .put((req, res) => {
    const product = products.find(p => p.id === +req.params.id);
    if (product) {
      Object.assign(product, req.body);
      res.json(product);
    } else {
      res.status(404).send('Product not found');
    }
  })
  .delete((req, res) => {
    const index = products.findIndex(p => p.id === +req.params.id);
    if (index !== -1) {
      const deleted = products.splice(index, 1);
      res.json(deleted);
    } else {
      res.status(404).send('Product not found');
    }
  });

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});