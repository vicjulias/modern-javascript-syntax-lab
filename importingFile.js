// This file imports the values from exportingFile.js.

// The default export is imported with a name you choose (here, 'name').
// Named exports must be imported using their exact names inside curly braces.
import name, { computer, age, job } from './exportingFile.js';

// Now you can use the imported values in this file.
console.log(name, computer, age, job);
