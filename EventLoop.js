
// Question: Predict the output of code that calls fs.readFile(__filename, ...) and, inside its callback, schedules both a zero-delay timer and setImmediate(). Why can this produce a different ordering from placing the same two statements directly in the main module?

const fs = require('fs');
fs.readFile(__filename, () => {
    console.log("Inside I/O callback");
    setTimeout(() => {
        console.log("Timer");
    }, 3000);
    setImmediate(() => {
        console.log("Immediate");
    });
});
setTimeout(() => {
    console.log("Main Timer");
}, 3000);
setImmediate(() => {
    console.log("Main Immediate");
});


// Here is the output which comes in my terminal.
// PS C:\Users\15012\OneDrive\Documents\Desktop\fsd assignment-1 Eventloop> node EventLoop.js
// Main Immediate
// Main Timer
// Inside I/O callback
// Immediate
// Timer



// Explanation: 

// fs.readFile() is an asynchronous operation, so its callback runs after the file reading is completed.
// When setTimeout() and setImmediate() are used inside the I/O callback, setImmediate() runs first.
// This is because after the I/O phase, the event loop goes to the check phase,
//  where setImmediate() is executed.
// But when we put setTimeout() and setImmediate() directly in the main module, their order is not fixed. 
// It depends on when the event loop reaches the timer and check phases.
// So, the main difference is that inside an I/O callback, setImmediate() normally runs before the timer,
//  while in the main module the order is not fixed.