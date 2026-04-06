const { settings } = require('./config');
const createLogger = require('./logger');

const log = createLogger('scheduler');

log('scheduler.js started');

function scheduleTask(name, interval, task) {
  const taskLogger = createLogger(`task:${name}`);

  taskLogger(`scheduled every ${interval} ms`);

  return setInterval(() => {
    taskLogger(`started`);
    task();
  }, interval);
}

scheduleTask('running', settings.defaultInterval, () => {
  log('running');
});

module.exports = {
  scheduleTask,
};
