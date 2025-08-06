import 'reflect-metadata';
import { Container } from 'typedi';
import { LoggerService } from './winston.logger';
import EmailService from 'services/emailService';

export async function loadDependencies(): Promise<void> {
    const logger: LoggerService = Container.get('logger');
    try {
        Container.set('emailService', new EmailService(logger));
        logger.info('Dependency injection container set up successfully.');
    } catch (error) {
        logger.error(`Error setting up dependency injection container: ${error}`);
        throw error;
    }
}
