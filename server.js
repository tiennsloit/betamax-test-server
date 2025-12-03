const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Hardcoded products (same as before)
const products = [
  { id: 1, name: "Wireless Headphones", catalog: "Electronics > Audio", price: 99.99, description: "Premium noise-cancelling headphones" },
  { id: 2, name: "Mechanical Keyboard", catalog: "Electronics > Peripherals", price: 129.99, description: "RGB mechanical keyboard" },
  { id: 3, name: "Smart Watch", catalog: "Electronics > Wearables", price: 249.99, description: "Fitness smartwatch with GPS" },
  { id: 4, name: "USB-C Hub", catalog: "Electronics > Accessories", price: 49.99, description: "7-in-1 hub with HDMI" },
  { id: 5, name: "Ergonomic Mouse", catalog: "Electronics > Peripherals", price: 39.99, description: "Vertical mouse" }
];

// POST /api/products - requires { "userId": "admin" }
app.post('/api/products', (req, res) => {
  const { userId } = req.body;

  // Validate that userId exists and is exactly "admin"
  if (!userId || userId !== 'admin') {
    return res.status(400).json({
      error: 'Access denied',
      message: 'Invalid or missing userId. Must be "admin".'
    });
  }

  // Success: return the product list
  res.json({
    success: true,
    data: products
  });
});

// Optional: root route so you know it's running
app.get('/', (req, res) => {
  res.send(`
    <h1>API Server Running</h1>
    <p>Send a POST request to <code>/api/products</code> with:</p>
    <pre>{
  "userId": "admin"
}</pre>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Test with POST /api/products + body { "userId": "admin" }`);
});