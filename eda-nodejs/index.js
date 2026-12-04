import "./Event Consumer/emailService.js"; 
import "./Event Consumer/auditLog.js";
import registerUser from "./Event Producer/userRegistration.js";

const newUser = {
    name: "John Doe",
    email: "john.doe@example.com"
};

registerUser(newUser);

