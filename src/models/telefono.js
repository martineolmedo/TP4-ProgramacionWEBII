import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Telefono = sequelize.define('Telefono', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  caracteristica: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  numero: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  tipo:{
    type: DataTypes.STRING, 
    allowNull: true 
  },
  //FK
  idUsuario: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  }
});

export default Telefono;