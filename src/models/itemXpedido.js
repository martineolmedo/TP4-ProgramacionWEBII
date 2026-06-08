import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ItemXPedido = sequelize.define('ItemXPedido', {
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
  idPedido: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  },
  idProducto: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  }
});

export default ItemXPedido;