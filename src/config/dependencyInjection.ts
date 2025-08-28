import 'reflect-metadata';
import { Container } from 'typedi';
import { LoggerService } from './winston.logger';
import EmailService from '../services/emailService';
import RoomService from '../services/roomService';
import { MeetingRepository } from '@/repositories/meetingRepository';
import RoomGateway from '@/api/gateways/roomGateway';

export async function loadDependencies(): Promise<void> {
    const logger: LoggerService = Container.get('logger');
    const meetingRepository: MeetingRepository = Container.get('meetingRepository');

    try {
        Container.set('emailService', new EmailService(logger));

        Container.set('roomService', new RoomService(logger, meetingRepository));

        Container.set('roomGateway', new RoomGateway(logger, Container.get('roomService')));

        logger.info('Dependency injection container set up successfully.');
    } catch (error) {
        logger.error(`Error setting up dependency injection container: ${error}`);
        throw error;
    }
}
