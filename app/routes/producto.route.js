module.exports = app => {
  const productos = require("../controllers/producto.controller.js");
  var router = require("express").Router();

  // Create a new Producto
  router.post("/create/", productos.create);
  // Retrieve all Productos
  router.get("/", productos.findAll);
  // Retrieve all active Productos
  router.get("/status", productos.findAllStatus);
  // Retrieve a single Producto by id
  router.get("/:id", productos.findOne);
  // Update a Producto by id
  router.put("/update/:id", productos.update);
  // Delete a Producto by id
  router.delete("/delete/:id", productos.delete);
  // Delete all Productos
  router.delete("/delete/", productos.deleteAll);

  // Ej. http://localhost:puerto/api/producto/
  app.use("/api/producto", router);
};
