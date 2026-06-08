import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ItemXCarrito = sequelize.define('ItemXCarrito', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  cantidad: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  precioUnitario: { 
    type: DataTypes.DECIMAL, 
    allowNull: false 
  },
  subtotal: { 
    type: DataTypes.DECIMAL, 
    allowNull: false 
  },

  //FK
  idCarrito: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  idProducto: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
});

export default ItemXCarrito;