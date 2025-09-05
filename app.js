const stringUtils = require('./stringUtils.js');

// 1. Test capitalize()
console.log('Testing capitalize()');
console.log(`hello: ${stringUtils.capitalize('hello')}`); // Expected: "Hello"
console.log(`world: ${stringUtils.capitalize('world')}`); // Expected: "World"

// 2. Test reverse()
console.log('Testing reverse()');
console.log(`hello: ${stringUtils.reverse('hello')}`); // Expected: "olleh"
console.log(`world: ${stringUtils.reverse('world')}`); // Expected: "dlrow"
console.log(`The quick brown fox jumped over the lazy dogs.: ${stringUtils.reverse('The quick brown fox jumped over the lazy dogs.')}`); // Expected: ".sgod yzal eht revo depmuj xof nworb kciuq ehT"

// 3. Test contains()
console.log('Testing contains()');
console.log(`"hello world" contains "world": ${stringUtils.contains('hello world', 'world')}`); // Expected: true
console.log(`"javascript" contains "script": ${stringUtils.contains('javascript', 'script')}`); // Expected: true
console.log(`"programming" contains "code": ${stringUtils.contains('programming', 'code')}`); // Expected: false
