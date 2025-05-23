import { Container } from 'typedi';
import logger from './winston.logger';

export async function loadDependencies(): Promise<void> {
    try {
        Container.set('logger', logger);
        logger.info('Dependency injection container set up successfully.');
    } catch (error) {
        logger.error('Error setting up dependency injection container:', error);
        throw error;
    }
}
