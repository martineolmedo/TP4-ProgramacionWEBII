import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ItemXCarrito = sequelize.define('ItemXCarrito', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  cantidad: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  },
  precioUnitario: { 
    type: DataTypes.DECIMAL, 
    allowNull: true 
  },
  subtotal: { 
    type: DataTypes.DECIMAL, 
    allowNull: true 
  },

  //FK
  idCarrito: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  },
  idProducto: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  }
});

export default ItemXCarrito;