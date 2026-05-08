const log = require('./logger');

console.log("scheduler.js is initializing and running synchronously...");
log("scheduler.js module has been loaded");

function managePeriodicTask(name, interval, task){
	log(`Task "${name}" has been scheduled with interval ${interval/1000} seconds`);
	setInterval(() => {
		task();
	}, interval);

	return {
		taskName: name,
		interval: interval,
		isActive: true
	};
}

managePeriodicTask("Status Logger", 10000, () => {
	log("running");
});

module.exports = { managePeriodicTask };

console.log("Scheduler is ready and waiting for tasks...");