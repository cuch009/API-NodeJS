const Joi = require("joi");

const productoSchema = Joi.object({
  nombre: Joi.string().min(2).max(100).required(),
  descripcion: Joi.string().max(255).allow(""),
  precio: Joi.number().positive().precision(2).required(),
  stock: Joi.number().integer().min(0).required(),
  status: Joi.boolean(),
  proveedorId: Joi.number().integer().required()
});

module.exports = productoSchema;
