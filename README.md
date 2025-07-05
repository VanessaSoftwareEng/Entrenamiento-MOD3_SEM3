# Product Management with JSON Server and Fetch API

## Description

This project simulates a backend server using JSON Server to manage a collection of products. It uses JavaScript's Fetch API to perform CRUD operations (Create, Read, Update, Delete) on the data stored in the server.

## Requirements

- Node.js installed
- JSON Server installed globally

To install JSON Server:
npm install -g json-server


## How to Run

1. Clone or download the project files to your computer.
2. Open a terminal and navigate to the project folder.
3. Start JSON Server with the following command:
json-server –watch db.json
4. In a new terminal window, run the JavaScript file using Node.js:
node gestion_api.js
## Files

- `db.json` : Simulated database containing product data.
- `management_api.js` : JavaScript program to perform CRUD operations using Fetch API.
- `README.md` : Instructions and description of the project.

## Features

- **GET**: Retrieve and display all products in the console.
- **POST**: Add a new product to the database after validating the data.
- **PUT**: Update an existing product’s details after validating the data.
- **DELETE**: Remove a product by its ID from the database after confirming its existence.
- **Validation**: Ensures the product has a `name` and a `price` which must be a positive number before sending data to the server.
- **Error Handling**: Displays clear messages in the console if any request fails or if the data is invalid.

## Console Messages

- All user-facing messages are displayed in **Spanish**.
- All code comments are written in **English** for developer understanding.

## Autor

**Vanessa Gomez Lopez**