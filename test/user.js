'use strict';

const Lab = require('@hapi/lab');
const { expect } = require('@hapi/code');
const { deployment } = require('../server/index');

const { describe, it, before, after } = exports.lab = Lab.script();

describe('Tests des routes User', () => {
    let server;

    before(async () => {
        server = await deployment();
    });

    after(async () => {
        await server.stop();
    });

    it('devrait créer un nouvel utilisateur avec succès', async () => {
        const randomId = Date.now();
        const payload = {
            firstName: 'Ilyas',
            lastName: 'Boukhari',
            password: 'TEST1234',
            mail: `ilyas${randomId}@boukhari.com`,
            username: `ilyas${randomId}`
        };

        const res = await server.inject({
            method: 'POST',
            url: '/user',
            payload: payload
        });

        expect(res.statusCode).to.equal(200);
        expect(res.result.mail).to.equal(payload.mail);
        expect(res.result.password).to.not.equal(payload.password);
        expect(res.result.scope).to.equal('user');
    });

    it('devrait se connecter et lister les utilisateurs avec un JWT', async () => {
        const loginRes = await server.inject({
            method: 'POST',
            url: '/user/login',
            payload: {
                mail: 'test@test.com',
                password: 'test1234'
            }
        });

        expect(loginRes.statusCode).to.equal(200);
        expect(loginRes.result.token).to.exist();

        const token = loginRes.result.token;

        const getRes = await server.inject({
            method: 'GET',
            url: '/users',
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        expect(getRes.statusCode).to.equal(200);
        expect(Array.isArray(getRes.result)).to.be.true();
    });
});