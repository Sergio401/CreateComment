const express = require('express');
const axios = require('axios');
const router = express.Router();

let comments = [];

// Crear un comentario
router.post('/', async (req, res) => {
  try {
    const { text, userId } = req.body;
    
    if (!text || !userId) {
      return res.status(400).json({ 
        error: 'El texto del comentario y userId son obligatorios' 
      });
    }

    const comment = {
      id: comments.length + 1,
      text,
      userId,
      timestamp: new Date().toISOString(),
      status: 'pending' 
    };

    try {
      const validationResponse = await axios.post('http://localhost:3001/validate', {
        text: comment.text,
        commentId: comment.id
      });

      comment.status = validationResponse.data.isAppropriate ? 'approved' : 'rejected';
      comment.validationDetails = validationResponse.data;

    } catch (validationError) {
      console.error('Error al validar comentario:', validationError.message);
      comment.status = 'pending';
      comment.validationError = 'Servicio de validación no disponible';
    }

    comments.push(comment);

    res.status(201).json({
      message: 'Comentario procesado',
      comment: {
        id: comment.id,
        status: comment.status,
        timestamp: comment.timestamp
      }
    });

  } catch (error) {
    console.error('Error al procesar comentario:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Listar todos los comentarios
router.get('/', (req, res) => {
  res.json({
    comments: comments.map(comment => ({
      id: comment.id,
      text: comment.text,
      userId: comment.userId,
      status: comment.status,
      timestamp: comment.timestamp
    }))
  });
});

// Listar un comentario específico
router.get('/:id', (req, res) => {
  const comment = comments.find(c => c.id === parseInt(req.params.id));
  if (!comment) {
    return res.status(404).json({ error: 'Comentario no encontrado' });
  }
  res.json(comment);
});

module.exports = router;