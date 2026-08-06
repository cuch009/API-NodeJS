module.exports = (sequelize, Sequelize) => {
  const Tutorial = sequelize.define("tutorial", {
    titulo: {
      type: Sequelize.STRING
    },
    descripcion: {
      type: Sequelize.STRING
    },
    publicado: {
      type: Sequelize.BOOLEAN
    }
  });
  return Tutorial;
};