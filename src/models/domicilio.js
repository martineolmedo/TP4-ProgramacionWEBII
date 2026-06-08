import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Domicilio = sequelize.define('Domicilio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  calle: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  numero: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  ciudad: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  provincia: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  codigoPostal: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  referencia: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  //FK
  idUsuario: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
});

export default Domicilio;