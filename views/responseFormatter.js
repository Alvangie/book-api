const formatSuccess = (message, data) => {
    return JSON.stringify({ status: "OK", message, data }, null, 2);
};

const formatError = (message) => {
    return JSON.stringify({ status: "ERROR", message }, null, 2);
};

module.exports = { formatSuccess, formatError };
