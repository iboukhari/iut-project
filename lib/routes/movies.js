'use strict';

const Joi = require('joi');

module.exports = [
    {
        method: 'post',
        path: '/movie',
        options: {
            tags: ['api'],
            description: 'Create a new movie',
            auth: {
                scope: ['admin']
            },
            validate: {
                payload: Joi.object({
                    title: Joi.string().required().min(1).example('Inception').description('Title of the movie'),
                    description: Joi.string().required().example('A thief who steals corporate secrets...').description('Synopsis'),
                    releaseDate: Joi.date().required().example('2010-07-21').description('Release date'),
                    director: Joi.string().required().min(2).example('Christopher Nolan').description('Director name')
                })
            }
        },
        handler: async (request, h) => {
            const { movieService } = request.services();
            return await movieService.create(request.payload);
        }
    },
    {
        method: 'get',
        path: '/movies',
        options: {
            tags: ['api'],
            description: 'Get all movies',
            auth: {
                scope: ['user', 'admin']
            }
        },
        handler: async (request, h) => {
            const { movieService } = request.services();
            return await movieService.findAll();
        }
    },
    {
        method: 'patch',
        path: '/movie/{id}',
        options: {
            tags: ['api'],
            description: 'Update a movie',
            auth: {
                scope: ['admin']
            },
            validate: {
                params: Joi.object({
                    id: Joi.number().integer().required()
                }),
                payload: Joi.object({
                    title: Joi.string().min(1),
                    description: Joi.string(),
                    releaseDate: Joi.date(),
                    director: Joi.string().min(2)
                }).min(1)
            }
        },
        handler: async (request, h) => {
            const { movieService } = request.services();
            return await movieService.update(request.params.id, request.payload);
        }
    },
    {
        method: 'delete',
        path: '/movie/{id}',
        options: {
            tags: ['api'],
            description: 'Delete a movie',
            auth: {
                scope: ['admin']
            },
            validate: {
                params: Joi.object({
                    id: Joi.number().integer().required()
                })
            }
        },
        handler: async (request, h) => {
            const { movieService } = request.services();
            await movieService.delete(request.params.id);
            return '';
        }
    },
    {
        method: 'get',
        path: '/movies/export',
        options: {
            tags: ['api'],
            description: 'Export Movies to a CSV',
            auth: {
                scope: ['admin']
            }
        },
        handler: async (request, h) => {
            const { rabbitmqService } = request.services();

            const user = request.auth.credentials;

            await rabbitmqService.requestExport(user);

            return { message: 'Votre demande d\'export a bien été prise en compte. Vous recevrez un mail avec le CSV en pièce jointe.' };
        }
    }
];