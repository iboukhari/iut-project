'use strict';

const Joi = require('joi');
const { Model } = require('@hapipal/schwifty');

module.exports = class Movie extends Model {

    static get tableName() {
        return 'movie';
    }

    static get joiSchema() {
        return Joi.object({
            id: Joi.number().integer().greater(0),
            title: Joi.string().min(1).example('Inception').description('Title of the movie'),
            description: Joi.string().example('A thief who steals corporate secrets...').description('Synopsis'),
            releaseDate: Joi.date().example('2010-07-21').description('Release date'),
            director: Joi.string().min(2).example('Christopher Nolan').description('Director name'),
            createdAt: Joi.date(),
            updatedAt: Joi.date()
        });
    }

    $beforeInsert(queryContext) {
        this.updatedAt = new Date();
        this.createdAt = this.updatedAt;
    }

    $beforeUpdate(opt, queryContext) {
        this.updatedAt = new Date();
    }
};