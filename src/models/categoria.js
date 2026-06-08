import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Categoria = sequelize.define('Categoria', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true
  },
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  descripcion: { 
    type: DataTypes.STRING, 
    allowNull: true 
  }
});

export default Categoria;