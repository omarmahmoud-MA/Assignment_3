// 1. What is the Node.js Event Loop?


// Single-threaded loop that continuously checks and processes different phases of tasks.
// Allows Node.js to manage I/O, timers, callbacks, promises, and more without blocking the main thread
// Uses libuv (C library) for handling the event loop, thread pool, and async operations.





// 2. What is Libuv and What Role Does It Play in Node.js? 


// libuv is a high-performance, open-source C library used internally by Node.js.
// Provides Node.js with asynchronous, event-driven capabilities.
// Implements the Event Loop, Thread Pool, and non-blocking I/O mechanisms.
// Enables Node.js to perform operations like file system access, DNS lookups, and networking without blocking the main thread.
// Acts as the abstraction layer between Node.js and the operating system.





// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? 


// Node.js uses libuv to manage asynchronous, non-blocking operations.
// I/O operations → handled by the OS or libuv’s mechanisms
// CPU-heavy async tasks → handled by libuv’s thread pool
// When the Event Loop reaches that phase, the callback or promise handler is executed on the main thread.
// This allows Node.js to stay non-blocking and handle many operations efficiently.





// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? 


// 1. Call Stack
// Stores the current executing functions in order.
// Runs synchronously (one at a time).
// If the stack is busy, Node.js cannot run other JS code.

// 2. Event Queue (Callback Queue / Task Queue)
// Holds callbacks and tasks that are ready to be executed (e.g., setTimeout, I/O results).
// Tasks wait here until the call stack is empty.

// 3. Event Loop
// The controller that keeps checking:
// Moves tasks from the event queue to the call stack when the stack is free.
// Enables Node.js to handle asynchronous, non-blocking behavior.





// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? 


// Part of libuv, used to execute heavy or blocking tasks in the background.
// Handles operations like:
// File system tasks (fs)
// DNS (non-network)
// Crypto operations
// Compression (zlib)
// Prevents blocking the main thread (event loop).


// Default thread pool size = 4 threads.
// Can be changed using the environment variable:
// export UV_THREADPOOL_SIZE=8
// (or any number between 1–128)
// Must be set before running the Node.js app.
// Example:
// UV_THREADPOOL_SIZE=16 node app.js





// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? 


// 1. Blocking Code (Synchronous)
// Executes one operation at a time on the call stack.
// Other code must wait until the current task finishes.
// If a blocking task takes long (e.g., heavy computation, sync file read), it freezes the event loop.
// Example: fs.readFileSync() blocks the main thread.


// 2. Non-Blocking Code (Asynchronous)
// Immediately offloaded to:
// libuv thread pool (e.g., fs, crypto, DNS)
// OS kernel (e.g., network I/O)
// Allows the event loop to continue executing other code.
// When the async task finishes, its callback/promise is sent to the Event Queue, and later executed when the Call Stack is free.
// Example: fs.readFile() is non-blocking.
