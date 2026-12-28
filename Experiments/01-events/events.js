const { EventEmitter } = require('node:events');

class Greeter extends EventEmitter {
  greet(name) {
    this.emit('greet', name);
  }

  exit() {
    this.emit('exit');
  }
}

// A small DOM-like target: addEventListener and dispatchEvent use EventEmitter.
class Button extends EventEmitter {
  addEventListener(type, listener) {
    this.on(type, listener);
  }

  dispatchEvent(event) {
    this.emit(event.type, event);
  }
}

if (require.main === module) {
  const greeter = new Greeter();
  greeter.on('greet', (name) => console.log(`Hello, ${name}!`));
  greeter.once('exit', () => console.log('Goodbye!'));
  greeter.greet('Student');
  greeter.exit();

  const button = new Button();
  button.addEventListener('click', (event) => console.log(`Clicked ${event.target}`));
  button.dispatchEvent({ type: 'click', target: 'Save button' });
}

module.exports = { Greeter, Button };
