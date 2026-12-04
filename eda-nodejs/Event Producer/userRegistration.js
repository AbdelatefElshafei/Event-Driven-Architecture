import { USER_REGISTERED } from "../Event System/eventTypes.js";
import publish from "../Event System/publish.js";

const registerUser = (user) => {
    console.log(`Registering user: ${user.name}`);
    publish(USER_REGISTERED, user);
    console.log("Producer: user saved, event published");
};

export default registerUser;