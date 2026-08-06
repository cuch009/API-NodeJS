module.exports = app => {
  const tutoriales = require("../controllers/tutorial.controller.js");
  var router = require("express").Router();

  router.post("/create/", tutoriales.create);
  router.get("/", tutoriales.findAll);
  router.get("/status", tutoriales.findAllPublished);
  router.get("/:id", tutoriales.findOne);
  router.put("/update/:id", tutoriales.update);
  router.delete("/delete/:id", tutoriales.delete);
  router.delete("/delete/", tutoriales.deleteAll);

  app.use("/api/tutorial", router);
};