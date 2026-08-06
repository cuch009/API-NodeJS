module.exports = app => {
  const proveedores = require("../controllers/proveedor.controller.js");
  var router = require("express").Router();

  // Create a new Proveedor
  router.post("/create/", proveedores.create);
  // Retrieve all Proveedores
  router.get("/", proveedores.findAll);
  // Retrieve all active Proveedores
  router.get("/status", proveedores.findAllStatus);
  // Retrieve a single Proveedor by id
  router.get("/:id", proveedores.findOne);
  // Update a Proveedor by id
  router.put("/update/:id", proveedores.update);
  // Delete a Proveedor by id
  router.delete("/delete/:id", proveedores.delete);
  // Delete all Proveedores
  router.delete("/delete/", proveedores.deleteAll);

  // Ej. http://localhost:puerto/api/proveedor/
  app.use("/api/proveedor", router);
};
