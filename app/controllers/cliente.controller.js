const db = require("../models");
const Cliente = db.clientes;
const Op = db.Sequelize.Op;
const clienteSchema = require("../validators/cliente.validator.js");

// Create and Save a new Client
exports.create = async (req, res) => {
  const { error, value } = clienteSchema.validate(req.body);

  if (error) {
    res.status(400).send({ message: error.details[0].message });
    return;
  }

  const cliente = {
    nombre: value.nombre,
    apellido: value.apellido,
    direccion: value.direccion,
    correo: value.correo,
    telefono: value.telefono,
    ingreso: value.ingreso,
    status: value.status ? value.status : false
  };

  try {
    const data = await Cliente.create(cliente);
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while creating the Client."
    });
  }
};

// Retrieve all Clients
exports.findAll = async (req, res) => {
  const nombre = req.query.nombre;
  var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

  try {
    const data = await Cliente.findAll({ where: condition });
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while retrieving clients."
    });
  }
};

// Find a single Client
exports.findOne = async (req, res) => {
  const id = req.params.id;

  try {
    const data = await Cliente.findByPk(id);
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: "Error retrieving Cliente with id=" + id });
  }
};

// Update a Client
exports.update = async (req, res) => {
  const id = req.params.id;

  try {
    const num = await Cliente.update(req.body, { where: { id: id } });
    if (num == 1) {
      res.send({ message: "Cliente was updated successfully." });
    } else {
      res.send({
        message: `Cannot update Client with id=${id}. Maybe Client was not found or req.body is empty!`
      });
    }
  } catch (err) {
    res.status(500).send({ message: "Error updating Client with id=" + id });
  }
};

// Delete a Client
exports.delete = async (req, res) => {
  const id = req.params.id;

  try {
    const num = await Cliente.destroy({ where: { id: id } });
    if (num == 1) {
      res.send({ message: "Client was deleted successfully!" });
    } else {
      res.send({ message: `Cannot delete Client with id=${id}. El cliente no fue encontrado!` });
    }
  } catch (err) {
    res.status(500).send({ message: "Could not delete Tutorial with id=" + id });
  }
};

// Delete all Clients
exports.deleteAll = async (req, res) => {
  try {
    const nums = await Cliente.destroy({ where: {}, truncate: false });
    res.send({ message: `${nums} Clients were deleted successfully!` });
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while removing all clients."
    });
  }
};

// Find all active Clients
exports.findAllStatus = async (req, res) => {
  try {
    const data = await Cliente.findAll({ where: { status: true } });
    res.send(data);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while retrieving Client."
    });
  }
};

