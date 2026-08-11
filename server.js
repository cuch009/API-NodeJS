// IMPORTANTE: dotenv debe cargarse antes que cualquier require que dependa de process.env
const dotenv = require("dotenv");
const envFile = process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";
dotenv.config({ path: envFile });

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

// El webhook de Stripe necesita el body CRUDO (sin parsear), por eso se registra
// antes que bodyParser.json() y usa express.raw en vez de JSON normal.
app.post("/api/pago/webhook", express.raw({ type: "application/json" }),
  require("./app/controllers/pago.controller.js").webhook
);

// Parsear requests de tipo application/json (para el resto de rutas)
app.use(bodyParser.json());

// Parsear requests de tipo application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync();
// // Si necesitas recrear las tablas desde cero (¡cuidado, borra los datos!):
// db.sequelize.sync({ force: true }).then(() => {
//   console.log("Drop and re-sync db.");
// });

// Ruta simple de prueba
app.get("/", (req, res) => {
  res.json({ message: "UMG Web Application", ambiente: process.env.NODE_ENV || "development" });
});

require("./app/routes/cliente.route")(app);
require("./app/routes/tutorial.routes")(app);
require("./app/routes/producto.route")(app);
require("./app/routes/proveedor.route")(app);
require("./app/routes/auth.route")(app);
require("./app/routes/pago.route")(app); // registra /crear-sesion (el webhook ya se registró arriba)

// Set port, listen for requests
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} [ambiente: ${process.env.NODE_ENV || "development"}].`);
});