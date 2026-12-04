import eventEmitter from "./eventEmitter.js";
const subscribe = (type, consumerName, handler) => {
    eventEmitter.on(type, async (event) => {
        console.log(`Consumer: ${consumerName} received event of type ${type}`);
        try{ 
        await handler(event);
        }
        catch(error){
            console.error(`Error in consumer ${consumerName} while processing event ${event.id} of type ${type}: ${error.message}`);
        }
    });
};
export default subscribe;