import { Sequelize, DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

export const Equipo = sequelize.define(
  'Equipo',
  {
    id:{
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nombre:{
      type: DataTypes.STRING,
      allowNull: false
    },
    ciudad:{
      type: DataTypes.STRING,
      allowNull: false
    },
    pais:{
      type: DataTypes.STRING,
      allowNull: false
    },
    estadio:{
      type: DataTypes.STRING,
      allowNull: false
    },
    fundacion:{
      type: DataTypes.DATE,
      allowNull: false
    }

  },
  {
    tableName: 'equipos',
  }
);

// `sequelize.define` also returns the model
console.log(Equipo === sequelize.models.Equipo); // true