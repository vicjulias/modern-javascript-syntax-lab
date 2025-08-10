// exportingFile.js exports multiple values, both a default export and named exports.

// A default export is used for a single main item from the module.
export default 'Matt';

// Named exports can be used for multiple items.
// You can export a value directly when it's declared.
export const computer = 'MacBook Pro'

// Or, you can declare variables first and then export them together.
const age = 43;
const job = 'programmer';

// This exports the `age` and `job` variables by their names.
export { age, job };
