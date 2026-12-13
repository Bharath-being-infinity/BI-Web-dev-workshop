const express = require('express');
const app = express();
const port = 3000 || process.env.PORT;

app.use(express.static("frontend"));

app.get('/', function(req, res) {
  res.send('Hello, World!');
});
app.get('/about', function(req, res) {
  res.send('This is the about page!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
