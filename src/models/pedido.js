import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pedido = sequelize.define('Pedido', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  estado: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  fechaPedido:{
    type: DataTypes.DATE, 
    allowNull: false 
  },
  total: { 
    type: DataTypes.DECIMAL, 
    allowNull: false 
  },

  //FK
  idUsuario: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
});

export default Pedido;