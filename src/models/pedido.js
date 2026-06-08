import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pedido = sequelize.define('Pedido', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  estado: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  fechaPedido:{
    type: DataTypes.DATE, 
    allowNull: true 
  },
  total: { 
    type: DataTypes.DECIMAL, 
    allowNull: true 
  },

  //FK
  idUsuario: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  }
});

export default Pedido;