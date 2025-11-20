const Juego = require('../models/Juego'); // Importa el modelo Juego de Mongoose

// Casos de éxito:
// 201 = Se creó correctamente (POST - Crear)
// 200 = Operación exitosa (GET / PUT / DELETE)

// Casos de error:
// 400 = Datos inválidos enviados por el cliente
// 404 = Recurso no encontrado
// 500 = Error interno del servidor

// Crear JUEGO
exports.crearJuego = async (req, res) => {
  try {
    const nuevoJuego = new Juego(req.body); 
    await nuevoJuego.save(); 
    res.status(201).json(nuevoJuego); 
  } catch (error) {
    res.status(400).json({ 
      error: 'Error al agregar juego. Verifique campos',
      details: error.message
    });
  }
};

// Obtener todos los juegos
exports.obtenerJuegos = async (req, res) => {
  try {
    const juegos = await Juego.find(); 
    res.status(200).json(juegos); 
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor al obtener juegos' }); 
  }
};

// Obtener juego por ID
exports.obtenerJuegoPorId = async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id); 

    if (!juego) {
      return res.status(404).json({ msg: 'Juego no encontrado' }); 
    }

    res.status(200).json(juego); 
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar el juego' }); 
  }
};

exports.actualizarJuego = async (req, res) => {
  try {
    const juego = await Juego.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } 
    );

    if (!juego) {
      return res.status(404).json({ msg: 'Juego no encontrado para actualizar' }); 
    }

    res.status(200).json(juego); 
  } catch (error) {
    res.status(400).json({ 
      error: 'Error al actualizar el juego',
      details: error.message
    });
  }
};

// Eliminar juego
exports.eliminarJuego = async (req, res) => {
  try {
    const juego = await Juego.findByIdAndDelete(req.params.id); 

    if (!juego) {
      return res.status(404).json({ msg: 'Juego no encontrado para eliminar' }); 
    }

    res.status(200).json({ msg: 'Juego eliminado exitosamente' }); 
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el juego' }); 
  }
};