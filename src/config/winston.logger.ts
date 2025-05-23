import { createLogger, format, transports, Logger, transport } from 'winston';

const customTransports: transport[] = [];
if (process.env.NODE_ENV !== 'production') {
    customTransports.push(
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.timestamp(),
                format.printf(({ timestamp, level, message }) => {
                    return `${timestamp} ${level}: ${message}`;
                }),
            ),
        }),
    );
} else {
    // Error logs in production
    customTransports.push(
        new transports.File({
            level: 'error',
            filename: 'error.log',
            format: format.combine(format.timestamp(), format.json()),
        }),
    );

    // General logs in production
    customTransports.push(
        new transports.File({
            level: 'info',
            filename: 'application.log',
            format: format.combine(format.timestamp(), format.json()),
        }),
    );
}

const logger: Logger = createLogger({
    level: 'info',
    transports: customTransports,
});
export default logger;
