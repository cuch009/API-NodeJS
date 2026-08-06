// Utilizamos module.exports para exportar el modelo para que pueda ser usado en otras clases
module.exports = (sequelize, Sequelize) => {
  // sequelize.define() define el nombre de la entidad en la BD, en este caso "producto"
  const Producto = sequelize.define("producto", {
    nombre: {
      type: Sequelize.STRING
    },
    descripcion: {
      type: Sequelize.STRING
    },
    precio: {
      type: Sequelize.FLOAT
    },
    stock: {
      type: Sequelize.INTEGER
    },
    status: {
      type: Sequelize.BOOLEAN
    }
    // proveedorId se agrega automáticamente por la asociación definida en app/models/index.js
  });
  return Producto;
};
