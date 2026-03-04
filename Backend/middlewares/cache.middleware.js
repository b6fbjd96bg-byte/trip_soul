const logger = require("../config/logger");

const cache = new Map();
const DURATION = 5 * 60 * 1000; // 5 minutes default

/**
 * Simple In-Memory Cache Middleware
 * @param {number} duration - Cache duration in milliseconds (default: 5 mins)
 */
exports.checkCache = (duration = DURATION) => (req, res, next) => {
    // Skip cache for non-GET requests or authenticacted users (if needed)
    if (req.method !== "GET") {
        return next();
    }

    const key = `__express__${req.originalUrl || req.url}`;
    const cachedResponse = cache.get(key);

    if (cachedResponse) {
        const { body, timestamp } = cachedResponse;

        // Check if cache is expired
        if (Date.now() - timestamp < duration) {
            // logger.info(`Cache Hit: ${key}`);
            return res.json(body);
        } else {
            cache.delete(key);
        }
    }

    // Capture the original send to cache it later
    const originalSend = res.json;
    res.json = (body) => {
        // Only cache successful responses
        if (res.statusCode === 200) {
            cache.set(key, {
                body,
                timestamp: Date.now()
            });
        }
        originalSend.call(res, body);
    };

    next();
};

exports.clearCache = () => {
    cache.clear();
    logger.info("Cache cleared");
};
