console.log("start");

process.nextTick(()=>{
    console.log("next tick ");
});

setTimeout(()=>{
    console.log("set timeout");
},5000);

setImmediate(()=>{
    console.log("set immediate");
});

console.log("end");