import eventEmitter from "./eventEmitter.js";
import { createEvent } from "./createEvent.js";

const publish = (type, payload) => {
    const event = createEvent(type, payload);
    console.log(`Producer: ${type} event created with ID: ${event.id}`);
    eventEmitter.emit(type, event);
    console.log(`Producer: ${type} event published`);
  };

export default publish;