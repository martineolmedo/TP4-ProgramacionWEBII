import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pago = sequelize.define('Pago', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  metodoPago: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  estadoPago: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  fechaPago:{
    type: DataTypes.DATE, 
    allowNull: false 
  },
  monto: { 
    type: DataTypes.DECIMAL, 
    allowNull: false 
  },

  //FK
  idPedido: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
});

export default Pago;