// GET: Fetch all products from the server
fetch("http://localhost:3000/products")
  .then((response) => response.json())
  .then((data) => {
    console.log("Productos disponibles:", data)
  })
  .catch((error) => {
    console.error("Error al obtener los productos:", error)
  })

// POST: Create a new product
const newProduct = { id: 4, name: "Screen", price: 200 }

// Validate data before sending
if (validations(newProduct)) {
  fetch("http://localhost:3000/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Producto agregado:", data)
    })
    .catch((error) => {
      console.error("Error al agregar el producto:", error)
    })
}

// PUT: Update an existing product
const updateProduct = { name: "Mouse", price: 30 }

// Validate data before updating
if (validations(updateProduct)) {
  fetch("http://localhost:3000/products/2", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updateProduct),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Producto actualizado:", data)
    })
    .catch((error) => {
      console.error("Error al actualizar el producto:", error)
    })
}

// DELETE: Delete a product by its ID
const productId = 4
let deletedProduct = null

// Get product before deleting
fetch(`http://localhost:3000/products/${productId}`)
  .then((response) => {
    if (!response.ok) throw new Error("Producto no encontrado")
    return response.json()
  })
  .then((product) => {
    deletedProduct = product
    return fetch(`http://localhost:3000/products/${productId}`, {
      method: "DELETE",
    })
  })
  .then(() => {
    console.log("Producto eliminado:", deletedProduct)
  })
  .catch((error) => {
    console.error("Error al eliminar el producto:", error)
  })

// Product validation function
function validations(product) {
  // Check if name exists and price is a positive number
  if (!product.name || typeof product.price !== "number" || product.price <= 0) {
    console.error("Datos del producto no válidos.")
    return false
  }
  return true
}