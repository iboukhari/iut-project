'use strict';

const { Service } = require('@hapipal/schmervice');
const Nodemailer = require('nodemailer');

module.exports = class MailService extends Service {

    transporter() {
        return Nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    }

    async sendWelcomeEmail(user) {
        const mailOptions = {
            from: '"NodejsIlyas" <no-reply@iut-project.com>',
            to: user.mail,
            subject: 'Bienvenue sur notre plateforme !',
            text: `Bonjour ${user.firstName},\n\nBienvenue ! Ton compte a bien été créé.`,
            html: `<b>Bonjour ${user.firstName},</b><br><br>Bienvenue ! Ton compte a bien été créé.`
        };

        const info = await this.transporter().sendMail(mailOptions);

        console.log('Message envoyé : %s', info.messageId);
        console.log('Aperçu du mail : %s', Nodemailer.getTestMessageUrl(info));

        return info;
    }

    async sendNewMovieEmail(user, movie) {
        const mailOptions = {
            from: '"NodejsIlyas" <no-reply@iut-project.com>',
            to: user.mail,
            subject: 'Nouveau film ajouté : ' + movie.title,
            text: `Bonjour ${user.firstName},\n\nUn nouveau film vient d'être ajouté à notre catalogue : ${movie.title} réalisé par ${movie.director}.\n\nBon visionnage !`,
            html: `<b>Bonjour ${user.firstName},</b><br><br>Un nouveau film vient d'être ajouté à notre catalogue : <b>${movie.title}</b> réalisé par ${movie.director}.<br><br>Bon visionnage !`
        };

        const info = await this.transporter().sendMail(mailOptions);
        console.log(`Mail nouveau film envoyé à ${user.mail} : ${Nodemailer.getTestMessageUrl(info)}`);
    }

    async sendMovieUpdatedEmail(user, movie) {
        const mailOptions = {
            from: '"NodejsIlyas" <no-reply@iut-project.com>',
            to: user.mail,
            subject: 'Mise à jour d\'un de vos films favoris !',
            text: `Bonjour ${user.firstName},\n\nLe film "${movie.title}", qui fait partie de vos favoris, a été mis à jour.\n\nÀ bientôt !`,
            html: `<b>Bonjour ${user.firstName},</b><br><br>Le film <b>"${movie.title}"</b>, qui fait partie de vos favoris, a été mis à jour.<br><br>À bientôt !`
        };

        const info = await this.transporter().sendMail(mailOptions);
        console.log(`Mail mise à jour envoyé à ${user.mail} : ${Nodemailer.getTestMessageUrl(info)}`);
    }

    async sendCsvExportEmail(user, csvData) {
        const destinataire = user.email || user.mail;

        const mailOptions = {
            from: '"NodejsIlyas" <no-reply@iut-project.com>',
            to: destinataire,
            subject: 'Export CSV de la bibliothèque de films',
            text: `Bonjour ${user.firstName},\n\nComme demandé, veuillez trouver ci-joint l'export CSV de tous les films.`,
            attachments: [
                {
                    filename: 'export_films.csv',
                    content: csvData
                }
            ]
        };

        const info = await this.transporter().sendMail(mailOptions);
        console.log(`Export CSV envoyé à ${destinataire} : ${Nodemailer.getTestMessageUrl(info)}`);
    }
};