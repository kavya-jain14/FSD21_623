// Run several times: timers and immediates scheduled from the top level may
// swap order. Inside I/O, setImmediate normally runs before a zero-delay timer.
const fs = require('node:fs');

console.log('synchronous start');
process.nextTick(() => console.log('nextTick'));
setTimeout(() => console.log('setTimeout (top level)'), 0);
setImmediate(() => console.log('setImmediate (top level)'));

fs.readFile(__filename, () => {
  process.nextTick(() => console.log('nextTick (I/O callback)'));
  setTimeout(() => console.log('setTimeout (I/O callback)'), 0);
  setImmediate(() => console.log('setImmediate (I/O callback)'));
});
console.log('synchronous end');
