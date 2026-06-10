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
      return res.status(404).json({ error: "equipo not found" });
    }
    return res.status(200).json(equipo);
  } catch (error) {
    console.error(`Error ${error}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};