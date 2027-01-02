const express = require('express');
const cors = require('cors');

// Create Express application
const app = express();
app.use(cors());
app.use(express.json());

// Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Middleware
app.use((req, res, next) => {
    console.log('Request received:', req.method, req.url);

    next();
});

// 2nd Middleware
app.use((req, res, next) => {
    console.log('Second middleware executed');

    next();
});

let products = [
    {
        id: 1,
        name: 'Laptop',
        price: 50000
    },
    {
        id: 2,
        name: 'Mobile',
        price: 20000
    },
    {
        id: 3,
        name: 'Headphones',
        price: 2000
    }
];

// GET all products
app.get('/products', (req, res) => {
    res.json(products);
});

// Define a route
app.get('/', (req, res) => {
    res.send('Express server is running.');
});

// GET product by ID
app.get('/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find((item) => item.id === productId);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.json(product);
});

app.get('/about', (req, res) => {
    res.send('This is the About page.');
});

app.get('/contact', (req, res) => {
    res.send('This is the Contact page.');
});

app.post('/submit', (req, res) => {
    res.send('POST request received successfully!');
});

// POST - Add a new product
app.post('/products', (req, res) => {
    const newProduct = req.body;

    products.push(newProduct);

    res.status(201).json({
        message: 'Product added successfully',
        product: newProduct
    });
});

// PUT - Update a product
app.put('/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find((item) => item.id === productId);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    product.name = req.body.name;
    product.price = req.body.price;

    res.json({
        message: 'Product updated successfully',
        product: product
    });
});

// DELETE - Remove a product
app.delete('/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(
        (item) => item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.json({
        message: 'Product deleted successfully',
        product: deletedProduct[0]
    });
});

// Start the server
app.listen(3001, () => {
    console.log('Express server running at http://localhost:3001');
});