import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
const MOCK_ROOMS_DATA = [
    {
        id: '1',
        name: 'The Brainstorm Room',
        status: 'Available',
        capacity: 8,
        building: 'Building A',
        floor: '3rd Floor',
        location: 'Zone B - East Wing',
        description: 'Cozy space for small team brainstorming sessions.',
        amenities: ['WiFi', 'Whiteboard', 'Natural Light', 'Projector'],
        operatingHours: [
            { day: 'Monday', openTime: '09:00', closeTime: '17:00' },
            { day: 'Tuesday', openTime: '09:00', closeTime: '17:00' },
            { day: 'Wednesday', openTime: '09:00', closeTime: '17:00' },
            { day: 'Thursday', openTime: '09:00', closeTime: '17:00' },
            { day: 'Friday', openTime: '09:00', closeTime: '17:00' },
        ],
        imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800',
    },
    {
        id: '2',
        name: 'Executive Suite',
        status: 'Reserved',
        capacity: 20,
        building: 'Building B',
        floor: '5th Floor',
        location: 'Zone A - North Wing',
        description: 'Premium boardroom for executive meetings and formal presentations.',
        amenities: ['WiFi', 'Video Conferencing', 'Whiteboard', 'Projector', 'Air Conditioning'],
        operatingHours: [
            { day: 'Monday', openTime: '08:00', closeTime: '20:00' },
            { day: 'Tuesday', openTime: '08:00', closeTime: '20:00' },
            { day: 'Wednesday', openTime: '08:00', closeTime: '20:00' },
            { day: 'Thursday', openTime: '08:00', closeTime: '20:00' },
            { day: 'Friday', openTime: '08:00', closeTime: '20:00' },
        ],
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    },
    {
        id: '3',
        name: 'Minimal Pod',
        status: 'Available',
        capacity: 4,
        building: 'Building C',
        floor: '1st Floor',
        location: 'Zone C - West Wing',
        amenities: [],
    },
];
function mockApiPlugin() {
    return {
        name: 'mock-api',
        configureServer(server) {
            server.middlewares.use('/api/rooms', (req, res, next) => {
                const rawId = req.url?.slice(1);
                if (!rawId) {
                    next();
                    return;
                }
                const id = decodeURIComponent(rawId);
                const room = MOCK_ROOMS_DATA.find((r) => r.id === id);
                res.setHeader('Content-Type', 'application/json');
                if (room) {
                    res.statusCode = 200;
                    res.end(JSON.stringify(room));
                }
                else {
                    res.statusCode = 404;
                    res.end(JSON.stringify({ error: 'Room not found' }));
                }
            });
        },
    };
}
export default defineConfig({
    plugins: [react(), mockApiPlugin()],
});
