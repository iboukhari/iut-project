'use strict';

const { Service } = require('@hapipal/schmervice');
const Boom = require('@hapi/boom');

module.exports = class FavoriteService extends Service {

    async add(userId, movieId) {
        const { Favorite } = this.server.models();

        const existing = await Favorite.query().findOne({ userId, movieId });
        if (existing) {
            throw Boom.conflict('Ce film est déjà dans vos favoris.');
        }

        return Favorite.query().insert({ userId, movieId });
    }

    async remove(userId, movieId) {
        const { Favorite } = this.server.models();

        const deletedCount = await Favorite.query().delete().where({ userId, movieId });

        if (deletedCount === 0) {
            throw Boom.notFound('Ce film n\'est pas dans vos favoris.');
        }

        return '';
    }

    async list(userId) {
        const { Favorite, Movie } = this.server.models();

        const favorites = await Favorite.query().where({ userId });
        const movieIds = favorites.map(fav => fav.movieId);

        return Movie.query().whereIn('id', movieIds);
    }
};