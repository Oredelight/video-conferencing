import { LoggerService } from "config/winston.logger";
export default class EmailService {
    private logger;
    constructor(logger: LoggerService);
    sendVerificationEmail(recipientEmail: string, verificationCode: string): Promise<any>;
    sendPasswordResetInitiationEmail(recipientEmail: string, verificationCode: string): Promise<any>;
}
