const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

// GET /api/rooms - Get all rooms
router.get('/', roomController.getAllRooms);

// GET /api/rooms/:id - Get room by ID
router.get('/:id', roomController.getRoomById);

// POST /api/rooms - Create new room
router.post('/', roomController.createRoom);

// PUT /api/rooms/:id/status - Update room status
router.put('/:id/status', roomController.updateRoomStatus);

// DELETE /api/rooms/:id - Delete room
router.delete('/:id', roomController.deleteRoom);

module.exports = router;