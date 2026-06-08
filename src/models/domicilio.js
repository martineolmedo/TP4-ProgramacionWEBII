import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Domicilio = sequelize.define('Domicilio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  calle: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  numero: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  ciudad: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  provincia: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  codigoPostal: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  referencia: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  //FK
  idUsuario: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  }
});

export default Domicilio;