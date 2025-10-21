const fs = require('fs').promises;
const path = require('path');


function logMessage(message) {
    fs.appendFile("logs.txt", `${message}`);
};
exports.logMessage = logMessage;