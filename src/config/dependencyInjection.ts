// src/config/dependencyInjection.ts
import 'reflect-metadata';
import { Container } from 'typedi';
import { LoggerService } from './winston.logger';
import EmailService from '../services/emailService';
import RoomService from '../services/roomService'; // Fixed: Default import

export async function loadDependencies(): Promise<void> {
    // Get logger instance from container
    const logger: LoggerService = Container.get('logger');
    
    try {
        // Set email service
        Container.set('emailService', new EmailService(logger));
        
        // Set room service with logger dependency
        Container.set('roomService', new RoomService(logger));
        
        logger.info('Dependency injection container set up successfully.');
    } catch (error) {
        logger.error(`Error setting up dependency injection container: ${error}`);
        throw error;
    }
}