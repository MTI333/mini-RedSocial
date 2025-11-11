// /src/routes/usuarios.routes.js

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { Usuario, Publicacion } = require('../db'); 

/*
 * --- RUTAS DE USUARIOS 
*/

// GET /api/usuarios?q&pagina&limite → lista usuarios con filtros
router.get('/', async (req, res, next) => {
  try {
    const { q = '', pagina = 1, limite = 10 } = req.query;
    const offset = (pagina - 1) * limite;

    const usuarios = await Usuario.findAll({
      where: {
        nombre: { [Op.like]: `%${q}%` }
      },
      offset: parseInt(offset),
      limit: parseInt(limite),
      order: [['id', 'ASC']]
    });

    res.json(usuarios);
  } catch (error) {
    next(error);
  }
});

// GET /api/usuarios/:id → detalle
router.get('/:id', async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ error: true, mensaje: 'Usuario no encontrado' });
    res.json(usuario);
  } catch (error) {
    next(error);
  }
});

// POST /api/usuarios → crea usuario
router.post('/', async (req, res, next) => {
  try {
    const { nombre, correo, ciudad } = req.body;
    const nuevo = await Usuario.create({ nombre, correo, ciudad });
    res.status(201).json(nuevo);
  } catch (error) {
    next(error);
  }
});

// PUT /api/usuarios/:id → actualiza parcial
router.put('/:id', async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ error: true, mensaje: 'Usuario no encontrado' });

    await usuario.update(req.body);
    res.json(usuario);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/usuarios/:id → elimina
router.delete('/:id', async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ error: true, mensaje: 'Usuario no encontrado' });

    await usuario.destroy();
    res.json({ mensaje: 'Usuario eliminado' });
  } catch (error) {
    next(error);
  }
});


/*
 * --- RUTA DE PUBLICACIONES (Modificada) ---
 */

/**
 * GET /api/usuarios/:id/publicaciones → publicaciones del usuario
 */
router.get('/:id/publicaciones', async (req, res, next) => {
  try {
    // 1. Validar que el usuario existe (¡Perfecto!)
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ error: true, mensaje: 'Usuario no encontrado' });

    // 2. Buscar todas las publicaciones de ese usuario
    const publicaciones = await Publicacion.findAll({
      where: { usuarioId: req.params.id },
      
    
      order: [['id', 'DESC']], // Mostrar más nuevas primero


      include: {
        model: Usuario,
        as: 'Usuario', // Alias por defecto (el nombre del modelo en mayúscula)
        attributes: ['nombre']
      }
    });

    res.json(publicaciones);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
