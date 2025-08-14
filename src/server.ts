import 'reflect-metadata';
import { LoggerService } from './config/winston.logger';
import app from './app';
import { loadDependencies } from './config/dependencyInjection';
import dbConnection from './config/databaseConfig';
import mongoose from 'mongoose';
import { PORT } from './config/env'; // centralized env config
import { Container } from 'typedi';
import { transporter } from 'config/emailConfig';
import EmailService from 'services/emailService';

let connection: mongoose.Mongoose;
const logger = Container.get<LoggerService>('logger');
const emailService = new EmailService(logger);

async function startServer(): Promise<void> {
    try {
        await loadDependencies();
        logger.info('Dependencies loaded successfully.');

        connection = await dbConnection(logger);
        logger.info('Database connected successfully.');

        if (await transporter.verify()) {
            logger.info('Email transporter successfully initialized!');
        } else {
            logger.info('Email Transporter failed initialization failed!');
            process.exit(1);
        }

        app.listen(PORT, () => {
            logger.info(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        logger.error(`Error during startup: ${error}`);
        process.exit(1);
    }
}

startServer();

// Graceful shutdown
process.on('SIGINT', async () => {
    logger.info('SIGINT received. Closing MongoDB connection.');
    await mongoose.connection.close();
    logger.info('MongoDB connection closed. Exiting process.');
    process.exit(0);
});

process.on('SIGTERM', async () => {
    logger.info('SIGTERM received. Closing MongoDB connection.');
    await mongoose.connection.close();
    logger.info('MongoDB connection closed. Exiting process.');
    process.exit(0);
});
