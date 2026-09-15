import { EventEmitter } from "node:events";

// Function to create DOM-like element
function createDOMElement() {

    const emitter = new EventEmitter();

    return {

        // Similar to addEventListener()
        addEventListener(eventName, callback) {
            emitter.on(eventName, callback);
        },

        // Similar to removeEventListener()
        removeEventListener(eventName, callback) {
            emitter.off(eventName, callback);
        },

        // Similar to dispatchEvent()
        dispatchEvent(event) {
            emitter.emit(event.type, event);
        },

    };
}


// Create a DOM-like object
const button = createDOMElement();


// Event listener
button.addEventListener("click", () => {
    console.log("button clicked");
});


// Event listener function
function handleclick(event) {
    console.log("button clicked", event.detail);
}


// Register event listener
button.addEventListener("click", handleclick);


// Trigger / fire event
button.dispatchEvent({
    type: "click",
    detail: "hello from node.js",
});


// Remove listener
button.removeEventListener("click", handleclick);