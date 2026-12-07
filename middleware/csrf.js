 const crypto = require('crypto');

function csrfProtection(req, res, next) {
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    }

    res.locals.csrfToken = req.session.csrfToken;

    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
        const token = req.body && req.body._csrf;

        if (typeof token !== 'string' ||
            token !== req.session.csrfToken) {
            return res.status(403).send('Invalid CSRF token');
        }
    }

    next();
}

module.exports = csrfProtection; 