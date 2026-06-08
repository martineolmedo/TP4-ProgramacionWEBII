import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Producto = sequelize.define('Producto', {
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
  },
  stock: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  },
  imagen: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  precio: { 
    type: DataTypes.DECIMAL(10, 2),
    validate: { min: 0 } 
  },

  //FK
  idCategoria: { 
    type: DataTypes.INTEGER, 
    allowNull: true 
  }
});

export default Producto;