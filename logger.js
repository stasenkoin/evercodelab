const { appName } = require('./config');

function createLogger(scope = 'app') {
  return function log(message) {
    console.log(`[${appName}] [${scope}] ${message}`);
  };
}

module.exports = createLogger;
