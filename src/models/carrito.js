import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Carrito = sequelize.define('Carrito', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  fechaCreacion: { 
    type: DataTypes.DATE, 
    allowNull: true 
  },

  //FK
  idUsuario: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
});

export default Carrito;