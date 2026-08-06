const db = require("../models");
const Producto = db.productos;
const Op = db.Sequelize.Op;
const productoSchema = require("../validators/producto.validator.js");

// Create and Save a new Producto
exports.create = async (req, res) => {
  const { error, value } = productoSchema.validate(req.body);

  if (error) {
    res.status(400).send({ message: error.details[0].message });
    return;
  }

  const producto = {
    nombre: value.nombre,
    descripcion: value.descripcion,
    precio: value.precio,
    stock: value.stock,
    status: value.status ? value.status : false,
    proveedorId: value.proveedorId
  };

  try {
    const data = await Producto.create(producto);
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while creating the Producto."
    });
  }
};

// Retrieve all Productos
exports.findAll = async (req, res) => {
  const nombre = req.query.nombre;
  var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

  try {
    const data = await Producto.findAll({ where: condition, include: "proveedor" });
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while retrieving productos."
    });
  }
};

// Find a single Producto
exports.findOne = async (req, res) => {
  const id = req.params.id;

  try {
    const data = await Producto.findByPk(id, { include: "proveedor" });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: "Error retrieving Producto with id=" + id });
  }
};

// Update a Producto
exports.update = async (req, res) => {
  const id = req.params.id;

  try {
    const num = await Producto.update(req.body, { where: { id: id } });
    if (num == 1) {
      res.send({ message: "Producto was updated successfully." });
    } else {
      res.send({
        message: `Cannot update Producto with id=${id}. Maybe Producto was not found or req.body is empty!`
      });
    }
  } catch (err) {
    res.status(500).send({ message: "Error updating Producto with id=" + id });
  }
};

// Delete a Producto
exports.delete = async (req, res) => {
  const id = req.params.id;

  try {
    const num = await Producto.destroy({ where: { id: id } });
    if (num == 1) {
      res.send({ message: "Producto was deleted successfully!" });
    } else {
      res.send({ message: `Cannot delete Producto with id=${id}. El producto no fue encontrado!` });
    }
  } catch (err) {
    res.status(500).send({ message: "Could not delete Producto with id=" + id });
  }
};

// Delete all Productos
exports.deleteAll = async (req, res) => {
  try {
    const nums = await Producto.destroy({ where: {}, truncate: false });
    res.send({ message: `${nums} Productos were deleted successfully!` });
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while removing all productos."
    });
  }
};

// Find all active Productos
exports.findAllStatus = async (req, res) => {
  try {
    const data = await Producto.findAll({ where: { status: true }, include: "proveedor" });
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while retrieving Producto."
    });
  }
};
