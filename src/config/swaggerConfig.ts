import swaggerJSDoc from 'swagger-jsdoc';
import { PORT } from './env';

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'OAU Video Conferencing API',
            version: '1.0.0',
            description: 'API docs for the OAU video conferencing backend.',
        },
        servers: [
            {
                url: `http://localhost:${PORT}/api/v1`,
            },
        ],
    },
    apis: ['src/api/routes/**/*.ts'], // Path to your route files
};

export const swaggerSpec = swaggerJSDoc(options);
