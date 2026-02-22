'use strict';

const { Service } = require('@hapipal/schmervice');

module.exports = class MovieService extends Service {

    async create(movie) {
        const { Movie, User } = this.server.models();
        const { mailService } = this.server.services();

        const newMovie = await Movie.query().insertAndFetch(movie);

        const allUsers = await User.query();

        allUsers.forEach(user => {
            mailService.sendNewMovieEmail(user, newMovie).catch(console.error);
        });

        return newMovie;
    }

    findAll() {
        const { Movie } = this.server.models();
        return Movie.query();
    }

    async update(id, movie) {
        const { Movie, Favorite, User } = this.server.models();
        const { mailService } = this.server.services();

        const updatedMovie = await Movie.query().patchAndFetchById(id, movie);

        const favorites = await Favorite.query().where({ movieId: id });

        const userIds = favorites.map(fav => fav.userId);

        if (userIds.length > 0) {
            const usersToNotify = await User.query().whereIn('id', userIds);

            usersToNotify.forEach(user => {
                mailService.sendMovieUpdatedEmail(user, updatedMovie).catch(console.error);
            });
        }

        return updatedMovie;
    }

    delete(id) {
        const { Movie } = this.server.models();
        return Movie.query().deleteById(id);
    }
};