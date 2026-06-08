import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pago = sequelize.define('Pago', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  metodoPago: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  estadoPago: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  fechaPago:{
    type: DataTypes.DATE, 
    allowNull: true 
  },
  monto: { 
    type: DataTypes.DECIMAL, 
    allowNull: true 
  },

  //FK
  idPedido: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  }
});

export default Pago;