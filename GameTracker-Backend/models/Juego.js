const mongoose = require('mongoose');

const JuegoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre del juego es obligatorio'],
        trim: true,
        unique: true
    },

    plataforma: {
        type: String,
        required: [true, 'La plataforma es obligatoria']
    },

    portadaURL: {
        type: String,
        required: false
    },

    estado: {
        type: Number,
        enum: ['Pendiente', 'Jugando', 'Completado'],
        default: 'Pendiente'
    },

    horasJugadas: {
        type: Number,
        default: 0,
        min: 0
    }


}, {
    timestemp: true
});

module.exports = mongoose.model('Juego', JuegoSchema);