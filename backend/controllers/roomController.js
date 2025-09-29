const Room = require('../models/room');

const roomController = {
    // Get all rooms
    getAllRooms: async (req, res) => {
        try {
            const rooms = await Room.getAll();
            res.json({ success: true, data: rooms });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // Get room by ID
    getRoomById: async (req, res) => {
        try {
            const room = await Room.getById(req.params.id);
            if (!room) {
                return res.status(404).json({ success: false, error: 'Room not found' });
            }
            res.json({ success: true, data: room });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // Create new room
    createRoom: async (req, res) => {
        try {
            const { room_number, price_monthly, facilities, status } = req.body;
            
            // Validasi input
            if (!room_number || !price_monthly) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'Room number and price are required' 
                });
            }

            const roomId = await Room.create({
                room_number,
                price_monthly,
                facilities,
                status
            });

            res.status(201).json({ 
                success: true, 
                message: 'Room created successfully',
                data: { id: roomId }
            });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // Update room status
    updateRoomStatus: async (req, res) => {
        try {
            const { status } = req.body;
            const affectedRows = await Room.updateStatus(req.params.id, status);
            
            if (affectedRows === 0) {
                return res.status(404).json({ success: false, error: 'Room not found' });
            }

            res.json({ success: true, message: 'Room status updated successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },

    // Delete room
    deleteRoom: async (req, res) => {
        try {
            const affectedRows = await Room.delete(req.params.id);
            
            if (affectedRows === 0) {
                return res.status(404).json({ success: false, error: 'Room not found' });
            }

            res.json({ success: true, message: 'Room deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    }
};

module.exports = roomController;