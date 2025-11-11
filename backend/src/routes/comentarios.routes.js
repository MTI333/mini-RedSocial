// /src/routes/comentarios.routes.js

const express = require('express');
const router = express.Router();
const { Comentario } = require('../db'); 
/**
 * DELETE /api/comentarios/:id → elimina un comentario
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const comentario = await Comentario.findByPk(req.params.id);
    
    // Validamos si el comentario existe
    if (!comentario) {
      return res.status(404).json({ error: true, mensaje: 'Comentario no encontrado' });
    }

    // Si existe, lo destruimos
    await comentario.destroy();
    
    res.status(204).send(); 
    // res.json({ mensaje: 'Comentario eliminado' }); // (Esto también está bien)

  } catch (error) {
    next(error); // Pasamos el error al middleware errorHandler
  }
});

module.exports = router;
