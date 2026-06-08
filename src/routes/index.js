import { Router } from 'express';
import administradorRoutes from "./administradorRoutes.js"
import carritoRoutes from './carritoRoutes.js'
import categoriaRoutes from './categoriaRoutes.js'
import domicilioRoutes from './domicilioRoutes.js'
import itemXcarritoRoutes from './itemXcarritoRoutes.js'
import itemXpedidoRoutes from './itemXpedidoRoutes.js'
import pagoRoutes from './pagoRoutes.js'
import pedidoRoutes from './pedidoRoutes.js'
import productoRoutes from './productoRoutes.js'
import telefonoRoutes from './telefonoRoutes.js'
import usuarioRoutes from './usuarioRoutes.js'


const router = Router(); 

router.use('/administradores', administradorRoutes)
router.use('/carritos', carritoRoutes)
router.use('/categorias', categoriaRoutes)
router.use('/domicilios', domicilioRoutes)
router.use('/itemXcarritos', itemXcarritoRoutes)
router.use('/itemXpedidos', itemXpedidoRoutes)
router.use('/pagos', pagoRoutes)
router.use('/pedidos', pedidoRoutes)
router.use('/productos', productoRoutes)
router.use('/telefonos', telefonoRoutes)
router.use('/usuarios', usuarioRoutes)


export default router;