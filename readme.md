Simple Web Server using Node.js

Objective

The objective of this assignment is to build a basic web server using Node.js and the built-in http module. The server handles multiple routes and serves corresponding HTML pages with proper HTTP status codes and error handling.

Project Description

This project demonstrates how to create a simple web server in Node.js without using any external frameworks like Express. The server listens on a specified port and serves different HTML pages based on the requested URL path.

The project includes:

Multiple routes (/home, /about, /contact)

Custom 404 error handling

CSS styling for all pages

Asynchronous file handling using fs module

Technologies Used

Node.js

HTTP Module

File System (fs) Module

HTML

CSS

Project Structure
simple-web-server/
│
├── server.js
├
│   ├── home.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
│
|
── style.css

Routes Implemented
Route	Description	Status Code
/home	Home page	200
/about	About page	200
/contact	Contact page	200
Invalid route	Custom 404 page	404
How to Run the Project
Prerequisites

Node.js installed on your system

Steps

Clone the repository or download the files

Open terminal in the project folder

Run the server:

node server.js


Open your browser and visit:

http://localhost:3000/home

http://localhost:3000/about

http://localhost:3000/contact

http://localhost:3000/location



![alt text](<Screenshot (468).png>)
![alt text](<Screenshot (469).png>)
![alt text](<Screenshot (470).png>)
![alt text](<Screenshot (471).png>)
![alt text](<Screenshot (472).png>)