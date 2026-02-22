'use strict';

const { Service } = require('@hapipal/schmervice');
const Encrypt = require('@iboukhari/iut-encrypt');
const Boom = require('@hapi/boom');
const Jwt = require('@hapi/jwt');

module.exports = class UserService extends Service {

    async create(user) {
        const { User } = this.server.models();
        const { mailService } = this.server.services();

        user.password = Encrypt.sha1(user.password);
        const newUser = await User.query().insertAndFetch(user);

        mailService.sendWelcomeEmail(newUser).catch(console.error);

        return newUser;
    }

    findAll() {
        const { User } = this.server.models();
        return User.query();
    }

    delete(id) {
        const { User } = this.server.models();
        return User.query().deleteById(id);
    }

    update(id, user) {
        const { User } = this.server.models();

        if (user.password) {
            user.password = Encrypt.sha1(user.password);
        }

        return User.query().patchAndFetchById(id, user);
    }

    async login(mail, password) {
        const { User } = this.server.models();

        const user = await User.query().findOne({ mail: mail });
        if (!user) {
            throw Boom.unauthorized('Email ou mot de passe incorrect');
        }

        const isValid = Encrypt.compareSha1(password, user.password);
        if (!isValid) {
            throw Boom.unauthorized('Email ou mot de passe incorrect');
        }

        const token = Jwt.token.generate(
            {
                aud: 'urn:audience:iut',
                iss: 'urn:issuer:iut',
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.mail,
                scope: user.scope
            },
            {
                key: 'a-string-secret-at-least-256-bits-long!',
                algorithm: 'HS512'
            },
            {
                ttlSec: 14400
            }
        );

        return { token: token };
    }
};