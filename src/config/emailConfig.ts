import nodemailer, { Transporter } from 'nodemailer';
import hbs from 'nodemailer-express-handlebars';
import path from 'path';
import { GMAIL_PASSWORD, GMAIL_USERNAME } from './env';

const transporter: Transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: GMAIL_USERNAME,
        pass: GMAIL_PASSWORD,
    },
});

const handleBarsOptions = {
    viewEngine: {
        partialsDir: path.resolve(__dirname, '../templates'),
        layoutsDir: path.resolve(__dirname, '../templates/layouts'),
        defaultLayout: 'main',
        extname: '.handlebars',
    },
    viewPath: path.resolve(__dirname, '../templates'),
    extName: '.handlebars',
};

transporter.use('compile', hbs(handleBarsOptions));

export { transporter };
