
import { USER_REGISTERED } from "../Event System/eventTypes.js";
import subscribe from "../Event System/subscribe.js";

subscribe(USER_REGISTERED, "Audit Log", async (event) => {
    const user = event.payload;
    console.log(`Audit Log: User registered - Name : ${user.name}, ${event.id}, Timestamp: ${event.timestamp}, Version: ${event.version}`);
});