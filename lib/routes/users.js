'use strict';

module.exports = {
    method: 'get',
    path: '/users',
    options: {
        tags: ['api'],
        description: 'Get all users',
        auth: {
            scope: ['user', 'admin']
        }
    },
    handler: async (request, h) => {

        const { userService } = request.services();

        return await userService.findAll();
    }
};