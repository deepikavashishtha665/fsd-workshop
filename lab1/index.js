import { EventEmitter } from "node:events";
const myemitter = new EventEmitter();

//register listner
myemitter.on("greet", (name) => {
    console.log(`Hello ${name}: welcome to the session`);
});
myemitter.on("exit", (reason) => {
    console.log(`session ending.Reason: ${reason}`);
});
myemitter.on("start",(course)=>{
    console.log(`${course} started`);
});
myemitter.on("attendence",(presente)=>{
    console.log(`total attendence ${presente}`);
});

//emit(trigger) event
myemitter.emit("greet", "Deepika Vashishtha");
myemitter.emit("exit", "session completed");
myemitter.emit("start","DSA COURSE");
myemitter.emit("attendence","74 total present 70");

