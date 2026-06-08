import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Producto = sequelize.define('Producto', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  descripcion: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  stock: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  imagen: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  precio: { 
    type: DataTypes.DECIMAL(10, 2),
    validate: { min: 0 } 
  },

  //FK
  idCategoria: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
});

export default Producto;