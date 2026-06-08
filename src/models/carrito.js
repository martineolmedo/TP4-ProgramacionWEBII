import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Carrito = sequelize.define('Carrito', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  fechaCreacion: { 
    type: DataTypes.DATE, 
    allowNull: false 
  },

  //FK
  idUsuario: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default Carrito;