const express = require('express');
const path = require('path');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON bodies from Fetch API requests.
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static frontend files (index.html, CSS, and client JS).
app.use(express.static(path.join(__dirname, 'public')));

// Mount RESTful student API endpoints.
app.use('/api/students', studentRoutes);

// Catch unknown API endpoints with a consistent JSON 404 response.
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.method} ${req.originalUrl} not found.`
  });
});

// Centralized error handler (handles malformed JSON and unexpected errors safely).
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload in request body.'
    });
  }

  console.error('Server error:', err.message);
  return res.status(500).json({
    success: false,
    message: 'An unexpected internal server error occurred.'
  });
});

app.listen(PORT, () => {
  console.log(`StudentHub Task 5 server running at http://localhost:${PORT}`);
});
