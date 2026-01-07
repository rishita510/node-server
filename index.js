// ------------------------------
// Basic web server using Node.js
// ------------------------------

// Importing the built-in http module
// This module helps us create a web server
const http = require('http');

// Importing the built-in fs (file system) module
// This module is used to read HTML and CSS files
const fs = require('fs');

// Defining the port number on which the server will run
const port = 3000;

// Creating the server using http.createServer()
// req  -> request object (information sent by browser)
// res  -> response object (what server sends back)
const app = http.createServer((req, res) => {

  // If user visits http://localhost:3000/home
  if (req.url === '/home') {

    // Sending HTTP status 200 (OK) and HTML content type
    res.writeHead(200, { 'Content-Type': 'text/html' });

    // Reading home.html file asynchronously
    fs.readFile('home.html', (err, data) => {
      // If file is not found or any error occurs
      if (err) {
        res.end('Error loading page');
        return;
      }
      // Sending the home.html content to the browser
      res.end(data);
    });

  }

  // If user visits http://localhost:3000/about
  else if (req.url === '/about') {

    res.writeHead(200, { 'Content-Type': 'text/html' });

    // Reading about.html file
    fs.readFile('about.html', (err, data) => {
      if (err) {
        res.end('Error loading page');
        return;
      }
      // Sending about page content
      res.end(data);
    });
  }

  // If user visits http://localhost:3000/contact
  else if (req.url === '/contact') {

    res.writeHead(200, { 'Content-Type': 'text/html' });

    // Reading contact.html file
    fs.readFile('contact.html', (err, data) => {
      if (err) {
        res.end('Error loading page');
        return;
      }
      // Sending contact page content
      res.end(data);
    });
  }

  // If browser requests the CSS file
  // This happens automatically when HTML has <link rel="stylesheet">
  else if (req.url === '/style.css') {

    // Reading style.css file
    fs.readFile('style.css', (err, data) => {
      if (err) {
        res.end('Error loading CSS');
        return;
      }
      // Setting correct content type for CSS
      res.writeHead(200, { 'Content-Type': 'text/css' });
      // Sending CSS file to browser
      res.end(data);
    });
  }

  // If user visits http://localhost:3000/location
  else if (req.url === '/location') {

    // Reading location.html file
    fs.readFile('location.html', (err, data) => {
      if (err) {
        res.end('Error loading page');
        return;
      }
      // Sending location page content
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  }

  // If user visits any unknown URL
  else {

    // Sending 404 page
    res.writeHead(200, { 'Content-Type': 'text/html' });

    // Reading 404.html file
    fs.readFile('404.html', (err, data) => {
      if (err) {
        res.end('Error loading page');
        return;
      }
      // Showing 404 error page
      res.end(data);
    });
  }
});

// Starting the server and listening on the given port
app.listen(port, () => {
  console.log(`App is listening on http://localhost:${port}`);
});
