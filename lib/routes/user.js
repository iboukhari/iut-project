'use strict';

const Joi = require('joi');

module.exports = [
    {
        method: 'post',
        path: '/user',
        options: {
            auth: false,
            tags: ['api'],
            validate: {
                payload: Joi.object({
                    firstName: Joi.string().required().min(3).example('John'),
                    lastName: Joi.string().required().min(3).example('Doe'),

                    password: Joi.string().required().min(8).example('HayvaniTaniyor'),
                    mail: Joi.string().email().required().example('john@doe.com'),
                    username: Joi.string().required().example('johndoe87')
                })
            }
        },
        handler: async (request, h) => {
            const { userService } = request.services();

            return await userService.create(request.payload);
        }
    },
    {
        method: 'delete',
        path: '/user/{id}',
        options: {
            tags: ['api'],
            auth: {
                scope: ['admin']
            },
            validate: {
                params: Joi.object({
                    id: Joi.number().integer().required().description('Id of the user to delete')
                })
            }
        },
        handler: async (request, h) => {
            const { userService } = request.services();

            await userService.delete(request.params.id);

            return '';
        }
    }, {
        method: 'patch',
        path: '/user/{id}',
        options: {
            tags: ['api'],
            auth: {
                scope: ['admin']
            },
            description: 'Update a user',
            validate: {
                params: Joi.object({
                    id: Joi.number().integer().required().description('Id of the user to update')
                }),
                payload: Joi.object({
                    firstName: Joi.string().min(3).example('John'),
                    lastName: Joi.string().min(3).example('Doe'),
                    password: Joi.string().min(8).example('nouveauMotDePasse'),
                    mail: Joi.string().email().example('john.new@doe.com'),
                    username: Joi.string().example('johndoe_new'),
                    scope: Joi.string().valid('user', 'admin')
                }).min(1)
            }
        },
        handler: async (request, h) => {
            const { userService } = request.services();
            return await userService.update(request.params.id, request.payload);
        }
    },
    {
        method: 'post',
        path: '/user/login',
        options: {
            auth: false,
            tags: ['api'],
            description: 'Login an user',
            validate: {
                payload: Joi.object({
                    mail: Joi.string().email().required().example('john@doe.com'),
                    password: Joi.string().required().example('monSuperMotDePasse123')
                })
            }
        },
        handler: async (request, h) => {
            const { userService } = request.services();
            return await userService.login(request.payload.mail, request.payload.password);
        }
    }
];