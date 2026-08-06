// Utilizamos module.exports para exportar el modelo para que pueda ser usado en otras clases
module.exports = (sequelize, Sequelize) => {
  // sequelize.define() define el nombre de la entidad en la BD, en este caso "proveedor"
  const Proveedor = sequelize.define("proveedor", {
    nombre: {
      type: Sequelize.STRING
    },
    contacto: {
      type: Sequelize.STRING
    },
    direccion: {
      type: Sequelize.STRING
    },
    correo: {
      type: Sequelize.STRING
    },
    telefono: {
      type: Sequelize.STRING
    },
    status: {
      type: Sequelize.BOOLEAN
    }
  });
  return Proveedor;
};
