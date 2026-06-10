import {Equipo} from '../model/EquipoModel.js';

export const getAllEquipos = async(req, res) =>{
    try {
        const equipos = await Equipo.findAll();
        return res.json(equipos);

    } catch (error) {
        console.error(`Error ${error}`);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}
