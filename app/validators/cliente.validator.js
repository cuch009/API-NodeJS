const Joi = require("joi");

const clienteSchema = Joi.object({
  nombre: Joi.string().min(2).max(100).required(),
  apellido: Joi.string().min(2).max(100).allow(""),
  direccion: Joi.string().max(255).allow(""),
  correo: Joi.string().email().required(),
  telefono: Joi.string().pattern(/^[0-9]{8,15}$/).allow(""),
  ingreso: Joi.date().allow(null),
  status: Joi.boolean()
});

module.exports = clienteSchema;