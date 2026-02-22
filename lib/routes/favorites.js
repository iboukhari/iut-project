'use strict';

const Joi = require('joi');

module.exports = [
    {
        method: 'post',
        path: '/favorite/{movieId}',
        options: {
            tags: ['api'],
            description: 'Add a movie to favorites',
            auth: {
                scope: ['user', 'admin']
            },
            validate: {
                params: Joi.object({
                    movieId: Joi.number().integer().required()
                })
            }
        },
        handler: async (request, h) => {
            const { favoriteService } = request.services();
            const userId = request.auth.credentials.id;
            return await favoriteService.add(userId, request.params.movieId);
        }
    },
    {
        method: 'delete',
        path: '/favorite/{movieId}',
        options: {
            tags: ['api'],
            description: 'Remove a movie from favorites',
            auth: {
                scope: ['user', 'admin']
            },
            validate: {
                params: Joi.object({
                    movieId: Joi.number().integer().required()
                })
            }
        },
        handler: async (request, h) => {
            const { favoriteService } = request.services();
            const userId = request.auth.credentials.id;
            await favoriteService.remove(userId, request.params.movieId);
            return '';
        }
    },
    {
        method: 'get',
        path: '/favorites',
        options: {
            tags: ['api'],
            description: 'List user favorite movies',
            auth: {
                scope: ['user', 'admin']
            }
        },
        handler: async (request, h) => {
            const { favoriteService } = request.services();
            const userId = request.auth.credentials.id;
            return await favoriteService.list(userId);
        }
    }
];