import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  apellido: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  email:{
    type: DataTypes.STRING, 
    allowNull: true 
  },
  password: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  fechaRegistro: { 
    type: DataTypes.DATE, 
    allowNull: true 
  }
});

export default Usuario;