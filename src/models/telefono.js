import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Telefono = sequelize.define('Telefono', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  caracteristica: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  numero: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  tipo:{
    type: DataTypes.STRING, 
    allowNull: false 
  },
  //FK
  idUsuario: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
});

export default Telefono;