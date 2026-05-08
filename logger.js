const config = require('./config');

function formatLogMessage(message) {
	const timestamp = new Date().toISOString();
	return `[${timestamp}] [${config.appName}] ${message}`;
}

function log(message) {
	console.log(formatLogMessage(message));
}

module.exports = log;