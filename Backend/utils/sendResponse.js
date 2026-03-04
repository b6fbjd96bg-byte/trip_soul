/**
 * Standardized API Response Helper
 * @param {Response} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {any} data - Data to send
 * @param {string} message - Optional message
 */
const sendResponse = (res, statusCode, data, message = "") => {
    const payload = {
        success: `${statusCode}`.startsWith("2"),
    };

    if (message) payload.message = message;

    if (data !== null && data !== undefined) {
        if (data.results !== undefined && Array.isArray(data.data)) {
            // Handle paginated responses or specific structures if needed
            // For now, flatten or keep as is. 
            // Let's stick to the prompt's requested shape: { success, data, message }
            // If data is an array, maybe we want count? The prompt said "Remove extra JSON nesting".
            // Let's keep it simple.
            payload.data = data;
        } else {
            payload.data = data;
        }
    }

    res.status(statusCode).json(payload);
};

module.exports = sendResponse;
