import express from "express";
import { sequelize } from "./db/conexion.js";
import {Equipo} from "./model/EquipoModel.js";
import equipoRouter from "./router/EquipoRouter.js"

const app = express();
const port = 3000;

app.use(express.json());
app.use("/api", equipoRouter);


const main = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true }); // Sincroniza los modelos con la base de datos
    console.log("Connection has been established successfully.");
    app.listen(port, () => {
      console.log(`Servidor corriendo en el puerto ${port}`);
    });
  } catch (error) {
    console.error(`Error ${error}`);
  }
};
main();
