import dotenv from 'dotenv';
import logger from './config/winston.logger';
import app from './app';
import { loadDependencies } from './config/dependencyInjection';

dotenv.config();
const PORT = process.env.BACKEND_SERVER_PORT || 3000;

async function startServer(): Promise<void> {
    try {
        await loadDependencies();
        logger.info('Dependencies loaded successfully.');
        app.listen(PORT, async () => {
            logger.info(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        logger.error('Error loading dependencies:', error);
        process.exit(1);
    }
}

startServer();
