import { Equipo } from "../model/EquipoModel.js";

export const getAllEquipos = async (req, res) => {
  try {
    const equipos = await Equipo.findAll();
    return res.status(200).json(equipos);
  } catch (error) {
    console.error(`Error ${error}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getEquipoById = async (req, res) => {
  try {
    const { id } = req.params;
    const equipo = await Equipo.findByPk(id);
    if (!equipo) {
      return res.status(404).json({ error: "equipo no encontrado" });
    }
    return res.status(200).json(equipo);
  } catch (error) {
    console.error(`Error ${error}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const createEquipo = async (req, res) => {
  try {
    const { nombre, ciudad, pais, estadio, fundacion } = req.body;

    if (!nombre || !ciudad || !pais || !estadio || !fundacion) {
      return res
        .status(400)
        .json({ error: "Todos los campos son obligatorios" });
    }

    const fechaFundacion = new Date(fundacion);
    if (isNaN(fechaFundacion.getTime())) {
      return res
        .status(400)
        .json({ error: "La fecha de fundación no es válida" });
    }

    const hoy = new Date();
    if (fechaFundacion > hoy) {
      return res
        .status(400)
        .json({ error: "La fecha de fundación no puede ser futura" });
    }

    const nuevoEquipo = await Equipo.create({
      nombre,
      ciudad,
      pais,
      estadio,
      fundacion: fechaFundacion,
    });

    return res.status(201).json(nuevoEquipo);
    
  } catch (error) {
    console.error(`Error ${error}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
