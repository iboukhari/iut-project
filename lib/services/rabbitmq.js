'use strict';

const { Service } = require('@hapipal/schmervice');
const amqp = require('amqplib');

module.exports = class RabbitmqService extends Service {
    async requestExport(user) {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        const queue = 'export_csv_queue';

        await channel.assertQueue(queue, { durable: true });

        channel.sendToQueue(queue, Buffer.from(JSON.stringify(user)));

        setTimeout(() => {
            connection.close();
        }, 500);
    }

    async initializeConsumer() {
        try {
            const connection = await amqp.connect('amqp://localhost');
            const channel = await connection.createChannel();
            const queue = 'export_csv_queue';

            await channel.assertQueue(queue, { durable: true });
            console.log('Consommateur RabbitMQ prêt, en attente de messages...');

            channel.consume(queue, async (msg) => {
                if (msg !== null) {
                    const user = JSON.parse(msg.content.toString());
                    console.log(`Demande d'export reçue pour : ${user.email || user.mail}`);

                    const { Movie } = this.server.models();
                    const movies = await Movie.query();

                    const headers = 'id,title,description,releaseDate,director\n';
                    const rows = movies.map(m => `"${m.id}","${m.title}","${m.description}","${m.releaseDate}","${m.director}"`).join('\n');
                    const csvData = headers + rows;

                    const { mailService } = this.server.services();
                    await mailService.sendCsvExportEmail(user, csvData);

                    channel.ack(msg);
                }
            });
        } catch (error) {
            console.error('Erreur RabbitMQ :', error);
        }
    }
};