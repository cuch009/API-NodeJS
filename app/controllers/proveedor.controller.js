const db = require("../models");
const Proveedor = db.proveedores;
const Op = db.Sequelize.Op;
const proveedorSchema = require("../validators/proveedor.validator.js");

// Create and Save a new Proveedor
exports.create = async (req, res) => {
  const { error, value } = proveedorSchema.validate(req.body);

  if (error) {
    res.status(400).send({ message: error.details[0].message });
    return;
  }

  const proveedor = {
    nombre: value.nombre,
    contacto: value.contacto,
    direccion: value.direccion,
    correo: value.correo,
    telefono: value.telefono,
    status: value.status ? value.status : false
  };

  try {
    const data = await Proveedor.create(proveedor);
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while creating the Proveedor."
    });
  }
};

// Retrieve all Proveedores
exports.findAll = async (req, res) => {
  const nombre = req.query.nombre;
  var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

  try {
    const data = await Proveedor.findAll({ where: condition });
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while retrieving proveedores."
    });
  }
};

// Find a single Proveedor
exports.findOne = async (req, res) => {
  const id = req.params.id;

  try {
    const data = await Proveedor.findByPk(id);
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: "Error retrieving Proveedor with id=" + id });
  }
};

// Update a Proveedor
exports.update = async (req, res) => {
  const id = req.params.id;

  try {
    const num = await Proveedor.update(req.body, { where: { id: id } });
    if (num == 1) {
      res.send({ message: "Proveedor was updated successfully." });
    } else {
      res.send({
        message: `Cannot update Proveedor with id=${id}. Maybe Proveedor was not found or req.body is empty!`
      });
    }
  } catch (err) {
    res.status(500).send({ message: "Error updating Proveedor with id=" + id });
  }
};

// Delete a Proveedor
exports.delete = async (req, res) => {
  const id = req.params.id;

  try {
    const num = await Proveedor.destroy({ where: { id: id } });
    if (num == 1) {
      res.send({ message: "Proveedor was deleted successfully!" });
    } else {
      res.send({ message: `Cannot delete Proveedor with id=${id}. El proveedor no fue encontrado!` });
    }
  } catch (err) {
    res.status(500).send({ message: "Could not delete Proveedor with id=" + id });
  }
};

// Delete all Proveedores
exports.deleteAll = async (req, res) => {
  try {
    const nums = await Proveedor.destroy({ where: {}, truncate: false });
    res.send({ message: `${nums} Proveedores were deleted successfully!` });
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while removing all proveedores."
    });
  }
};

// Find all active Proveedores
exports.findAllStatus = async (req, res) => {
  try {
    const data = await Proveedor.findAll({ where: { status: true } });
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while retrieving Proveedor."
    });
  }
};
