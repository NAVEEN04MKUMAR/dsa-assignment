# JavaScript Interview Notes

My JavaScript interview preparation notes: short answers plus runnable examples. Expected output is shown in comments. Browser-only examples (DOM, storage, service workers) are marked as such.

## Contents

1. [Data types and coercion](#1-data-types-and-coercion)
2. [Strings](#2-strings)
3. [Objects, JSON and Map](#3-objects-json-and-map)
4. [Arrays: slice and splice](#4-arrays-slice-and-splice)
5. [Operators](#5-operators)
6. [Functions](#6-functions)
7. [Scope, hoisting and variables](#7-scope-hoisting-and-variables)
8. [Prototypes, classes and OOP](#8-prototypes-classes-and-oop)
9. [Asynchronous JavaScript: callbacks and promises](#9-asynchronous-javascript-callbacks-and-promises)
10. [Strict mode](#10-strict-mode)
11. [Browser APIs](#11-browser-apis)
12. [Miscellaneous](#12-miscellaneous)

---

## 1. Data types and coercion

JavaScript has seven primitive types (`string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`) and one non-primitive type, `object` (which includes arrays and functions).

### Type coercion

Coercion is the automatic (implicit) or manual (explicit) conversion of a value from one type to another.

```js
// undefined in arithmetic -> NaN
console.log(undefined / 10); // NaN

// null is converted to 0
console.log(null + 10); // 10

// true -> 1, false -> 0
console.log(true + 10, false + 10); // 11 10

// string -> number (invalid numbers become NaN)
console.log(Number('123')); // 123
console.log(Number('abc')); // NaN

// + with a string concatenates, evaluated left to right
console.log(2 + 4 + '7'); // "67"  (2 + 4 = 6, then 6 + "7")
```

### Boolean and truthy / falsy values

The falsy values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN`. Everything else, including every object and the strings `"false"` and `"0"`, is truthy.

```js
// truthy
console.log(Boolean(10));       // true
console.log(Boolean(2.74));     // true
console.log(Boolean(1 < 2));    // true
console.log(Boolean('false'));  // true (non-empty string)
console.log(Boolean({}));       // true

// falsy
console.log(Boolean(0));        // false
console.log(Boolean(''));       // false
console.log(Boolean(-0));       // false
console.log(Boolean(null));     // false
console.log(Boolean(NaN));      // false
console.log(Boolean(1 > 2));    // false
```

### Symbol

A `Symbol` is a unique identifier. Two symbols are never equal, even with the same description. Symbols are useful as object keys that cannot collide with other keys.

```js
const sym1 = Symbol('description');
const sym2 = Symbol('description');
console.log(sym1 === sym2); // false

const mySymbol = Symbol('mySymbol');
const obj = { [mySymbol]: 'some value' };
console.log(obj[mySymbol]); // "some value"
```

### `undefined`

`undefined` means "no value has been assigned". You get it when:

```js
let value;
console.log(value); // undefined: declared but not assigned

function sayHi(name) {
  console.log(`hi ${name}`);
}
const x = sayHi('Alice'); // hi Alice
console.log(x);           // undefined: the function returns nothing

const person = { name: 'Alice', age: 25 };
console.log(person.salary); // undefined: property does not exist
```

### `null`

`null` is an intentional "no object" value, set by the programmer.

```js
class Square {
  constructor(length) {
    this.length = length;
  }
  static createSquare(length) {
    return length > 0 ? new Square(length) : null;
  }
}

console.log(Square.createSquare(10)); // Square { length: 10 }
console.log(Square.createSquare());   // null

const myValue = null;
console.log(myValue ? 'not null' : 'null'); // "null" (null is falsy)
```

### `null` vs `undefined`

| | `undefined` | `null` |
| --- | --- | --- |
| Meaning | Value not assigned yet | Intentionally empty |
| Set by | JavaScript (default) | The programmer |
| `typeof` | `"undefined"` | `"object"` (a historical bug in the language) |
| `==` | `null == undefined` is `true` | `null === undefined` is `false` |

```js
let a;        // undefined
let b = null; // null
console.log(a, b);         // undefined null
console.log(typeof null);  // "object"
```

### Undeclared vs undefined

- **Undeclared**: the variable was never declared with `var`, `let` or `const`. Reading it throws `ReferenceError`.
- **Undefined**: the variable exists but has no value.

```js
let declared;
console.log(declared); // undefined
// console.log(neverDeclared); // ReferenceError: neverDeclared is not defined
console.log(typeof neverDeclared); // "undefined" (typeof does not throw)
```

### `NaN`

`NaN` ("Not-a-Number") is a special `number` value produced by an invalid numeric operation.

```js
console.log(typeof NaN);        // "number"
console.log(NaN === NaN);       // false: the only value not equal to itself
console.log(0 / 0);             // NaN
console.log(Math.sqrt(-1));     // NaN
console.log(parseInt('abc'));   // NaN

// isNaN() coerces its argument first; Number.isNaN() does not
console.log(isNaN('abc'));        // true  ("abc" -> NaN)
console.log(Number.isNaN('abc')); // false (it is a string, not NaN)
console.log(Number.isNaN(NaN));   // true
```

### `typeof`

`typeof` returns a string describing the type of its operand.

```js
console.log(typeof 'Hello');              // "string"
console.log(typeof 42);                   // "number"
console.log(typeof true);                 // "boolean"
console.log(typeof undefined);            // "undefined"
console.log(typeof Symbol());             // "symbol"
console.log(typeof 9007199254740991n);    // "bigint"
console.log(typeof { name: 'Alice' });    // "object"
console.log(typeof [1, 2, 3]);            // "object" (use Array.isArray)
console.log(typeof null);                 // "object" (known quirk)
console.log(typeof function () {});       // "function"
```

## 2. Strings

A string is a sequence of characters used for text. It can be written with single quotes, double quotes or backticks (template literals).

```js
const single = 'single quotes';
const double = "double quotes";
const wrapper = new String('String object'); // an object, rarely needed
const topic = 'template literal';
console.log(`string created using ${topic}`); // interpolation

const empty1 = '';
const empty2 = "";

// multi-line string with a template literal
const multiLine = `line one
line two
line three`;
console.log(multiLine);
```

### Common string operations

```js
const str = 'JAVASCRIPT';
console.log(str.length);                 // 10

console.log('JAVA' + 'SCRIPT');          // "JAVASCRIPT" (concatenation)

// escape characters
console.log('\'single\'', "\"double\"", '\\backslash\\');

// a backslash at the end of a line continues the string literal
const continued = 'very long \
string';
console.log(continued); // "very long string"

// or split with + across lines
const joined = 'very long ' +
  'string';
console.log(joined);

const sentence = 'learning javascript every day';
console.log(sentence.substring(9, 19));  // "javascript"
console.log(sentence.toUpperCase());     // "LEARNING JAVASCRIPT EVERY DAY"
console.log(sentence.toLowerCase());
console.log('   padded   '.trim());      // "padded"
console.log(sentence.replace('every day', 'daily')); // "learning javascript daily"

const word = 'beautiful';
console.log(word.charAt(0));   // "b"
console.log(word.charAt(100)); // "" (empty string when out of range)
```

### `localeCompare`

Returns a negative number if the string sorts **before** the argument, a positive number if it sorts **after**, and `0` if they are equal.

```js
console.log('mech'.localeCompare('cse')); // 1  ("mech" sorts after "cse")
console.log('cse'.localeCompare('mech')); // -1 ("cse" sorts before "mech")
console.log('cse'.localeCompare('cse'));  // 0  (equal)
```

## 3. Objects, JSON and Map

### Ways to create an object

```js
// 1. Object literal
const user = { name: 'Alice', age: 25 };

// 2. new Object()
const obj2 = new Object();
obj2.key1 = 'value1';
obj2.key2 = 'value2';
console.log(obj2); // { key1: 'value1', key2: 'value2' }

// 3. Object.create(proto, propertyDescriptors)
const proto = { role: 'student', branch: 'mechanical' };
const descriptors = {
  prop1: { value: 'value1', writable: true, enumerable: true, configurable: true },
  prop2: { value: 'value2', writable: false, enumerable: true, configurable: false },
};
const created = Object.create(proto, descriptors);
console.log(created.role);   // "student" (inherited from proto)
console.log(created.prop1);  // "value1"  (own property)
console.log(created);        // { prop1: 'value1', prop2: 'value2' } (inherited keys are not printed)

// 4. Constructor function or class (see section 8)
```

The second argument of `Object.create` must be property **descriptors**. Passing a plain object such as `{ prop1: 'value1' }` throws a `TypeError`, because `'value1'` is not a descriptor object.

### Accessing, checking, iterating and deleting properties

```js
const school = {
  name: 'Vivekananda School',
  location: 'Delhi',
  established: '1971',
  displayInfo() {
    console.log(`${this.name} was established in ${this.established} at ${this.location}`);
  },
};
school.displayInfo();                       // dot notation inside
console.log(school['name'].split(' ')[0]);  // "Vivekananda" (bracket notation)

// own vs inherited properties
console.log(school.hasOwnProperty('name'));     // true
console.log(school.hasOwnProperty('toString')); // false (inherited from Object.prototype)

// make a property read-only
const person = { name: 'John' };
Object.defineProperty(person, 'name', { writable: false });
person.name = 'Jane';      // silently ignored (TypeError in strict mode)
console.log(person.name);  // "John"

// for...in also visits inherited enumerable keys
const base = { gender: 'male' };
const person1 = Object.create(base);
person1.name = 'Adam';
person1.age = 45;
for (const key in person1) console.log(key); // name, age, gender

// delete removes an own property
const obj1 = { propFirst: 'Name' };
delete obj1.propFirst;
console.log(obj1.propFirst); // undefined
```

### JSON

JSON (JavaScript Object Notation) is a lightweight text format for exchanging data, for example between a client and a server.

```js
// JSON string -> object
const jsonString = '{"name":"Alice","age":25}';
const parsed = JSON.parse(jsonString);
console.log(parsed.name, parsed.age); // Alice 25

// object -> JSON string
const data = { name: 'Alice', age: 25, address: { area: 'Main Street' } };
console.log(JSON.stringify(data)); // {"name":"Alice","age":25,"address":{"area":"Main Street"}}

// access and modify
data.address.area = 'Park Avenue';
data['age'] = 26;

// iterate
for (const key in data) console.log(`${key}: ${JSON.stringify(data[key])}`);

// merge objects with spread
const merged = { ...{ name: 'Alice' }, ...{ age: 25 }, ...{ city: 'London' } };
console.log(merged); // { name: 'Alice', age: 25, city: 'London' }
```

### Object vs Map

| | Object | Map |
| --- | --- | --- |
| Key types | Strings and symbols only (numbers are converted to strings) | Any value, including objects and functions |
| Key order | Integer-like keys first in ascending order, then string keys in insertion order | Always insertion order |
| Size | `Object.keys(obj).length` | `map.size` |
| Iteration | `for...in`, `Object.keys/entries` | `for...of`, `map.forEach` |
| Performance | Fine for fixed records | Optimised for frequent additions and removals |
| Inherited keys | Has a prototype (`toString`, ...) unless `Object.create(null)` | No inherited keys |
| Typical use | Records, JSON data | Dynamic key-value collections, non-string keys |

```js
const obj = {};
obj[123] = 'value1'; // key becomes the string "123"
obj[456] = 'value4';
console.log(Object.keys(obj).length); // 2

const user = { name: 'Alice', age: 25, profession: 'Engineer' };
for (const [key, value] of Object.entries(user)) console.log(key, value);

const map = new Map();
map.set(123, 'number key');
map.set({ key: 'val1' }, 'object key');
console.log(map.size); // 2
for (const [key, value] of map) console.log(key, value);
```

## 4. Arrays: slice and splice

### `slice(start, end)`

Returns a **new** array with the elements from `start` up to (not including) `end`. The original array is not changed. Negative indexes count from the end.

```js
const array = [1, 2, 3, 4];
console.log(array.slice(0, 2));   // [1, 2]
console.log(array.slice(0));      // [1, 2, 3, 4] (shallow copy)
console.log(array.slice(-3));     // [2, 3, 4]
console.log(array.slice(-3, -2)); // [2]  (start inclusive, end exclusive)
console.log(array.slice(-3, -1)); // [2, 3]
```

### `splice(start, deleteCount, ...items)`

Adds, removes or replaces elements **in place** and returns an array of the removed elements.

```js
// remove
const a = [1, 2, 3, 4, 5];
console.log(a.splice(2, 2)); // [3, 4]
console.log(a);              // [1, 2, 5]

// insert (deleteCount = 0)
const b = [1, 2, 3, 4, 5];
b.splice(2, 0, 6);
console.log(b);              // [1, 2, 6, 3, 4, 5]

// replace
const c = [1, 2, 3, 4, 5];
console.log(c.splice(2, 2, 6, 7, 8)); // [3, 4]
console.log(c);                       // [1, 2, 6, 7, 8, 5]
```

### slice vs splice

| `slice` | `splice` |
| --- | --- |
| Does not modify the original array | Modifies the original array |
| Returns the selected elements | Returns the removed elements |
| Used to copy or pick part of an array | Used to insert, remove or replace elements |

## 5. Operators

### `==` vs `===`

`==` (loose equality) converts the operands to a common type before comparing. `===` (strict equality) compares value **and** type, without conversion.

```js
console.log(1 == '1');          // true
console.log(true == '1');       // true
console.log(false == '1');      // false
console.log(null == undefined); // true

console.log(1 === '1');          // false
console.log(true === 1);         // false
console.log(null === undefined); // false
```

### Double exclamation `!!`

`!!value` converts any value to its boolean equivalent. The first `!` converts and negates, the second negates again.

```js
console.log(!!'hello'); // true
console.log(!!0);       // false
```

### `delete`

`delete` removes an own property from an object. It cannot delete variables declared with `var`, `let` or `const`, and it does not affect the prototype chain. On an array it leaves an empty slot without changing the length, so use `splice` instead.

```js
const person = { name: 'John', age: 30 };
delete person.age;
console.log(person);      // { name: 'John' }

const numbers = [1, 2, 3, 4];
delete numbers[2];
console.log(numbers);        // [ 1, 2, <1 empty item>, 4 ]
console.log(numbers.length); // 4
```

### `eval`

`eval(string)` runs a string as JavaScript code. Avoid it: it is a security risk with untrusted input (code injection), it is slower, and it makes debugging harder. To read data use `JSON.parse`. The `Function` constructor has the same injection risk, so it is not a safe replacement.

```js
const x = 10;
const y = 20;
console.log(eval('x + y')); // 30

// Never do this with user input: the string is executed as code.
// const userInput = "alert('hacked!')";
// eval(userInput);
```

### `isFinite` vs `Number.isFinite`

The global `isFinite()` converts its argument to a number first. `Number.isFinite()` does not convert, so it only returns `true` for actual finite numbers.

```js
console.log(isFinite(100));       // true
console.log(isFinite('50'));      // true  ("50" -> 50)
console.log(isFinite('hello'));   // false
console.log(isFinite(Infinity));  // false
console.log(isFinite(NaN));       // false
console.log(isFinite(''));        // true  ("" -> 0)
console.log(isFinite(null));      // true  (null -> 0)

console.log(Number.isFinite('100')); // false (no coercion)
console.log(Number.isFinite(100));   // true
```

## 6. Functions

### Arrow functions

A shorter syntax for function expressions. Arrow functions do not have their own `this`, `arguments` or `prototype`, and cannot be used with `new`.

```js
const sum = (a, b) => a + b;          // multiple parameters
const greet = (name) => `Hey, how are you ${name}?`; // one parameter
const hello = () => 'Hey, how are you?';            // no parameters
console.log(sum(5, 3), greet('Alice'), hello());
```

### First-class functions

Functions are values: they can be assigned to variables, passed as arguments, returned from other functions and stored in objects or arrays.

```js
const sayHello = function () {
  console.log('hello');
};

function execute(fn) {
  fn();
}
execute(sayHello); // passed as an argument

function multiplier(factor) {
  return (number) => number * factor; // returned from a function
}
const triple = multiplier(3);
console.log(triple(5)); // 15

const operations = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b,
};
console.log(operations.add(2, 3), operations.multiply(2, 3)); // 5 6
```

### First-order vs higher-order functions

- **First-order function**: does not take a function as an argument and does not return one.
- **Higher-order function**: takes a function as an argument and/or returns a function (`map`, `filter`, `reduce`, `multiplier` above).

```js
function add(a, b) {        // first-order
  return a + b;
}

function operate(fn, x, y) { // higher-order
  return fn(x, y);
}
console.log(operate(add, 5, 3)); // 8
```

### Unary function

A function that accepts exactly one argument.

```js
const square = (a) => a * a;
console.log(square(3)); // 9
```

### Currying

Transforming a function that takes several arguments into a chain of functions that each take one argument. The final result is computed once all arguments are supplied.

```js
const multiply = (a) => (b) => a * b;
const double = multiply(2);
console.log(double(5));      // 10
console.log(multiply(3)(4)); // 12
```

### Pure functions

A pure function always returns the same output for the same input and has no side effects (it does not modify external state).

```js
function addPure(a, b) {
  return a + b; // pure
}

let count = 5;
function increment() {
  count += 1; // impure: modifies a variable outside the function
  return count;
}
console.log(addPure(2, 3), increment()); // 5 6
```

### `call`, `apply` and `bind`

All three set the value of `this` for a function.

- `call(thisArg, arg1, arg2, ...)`: calls the function immediately, arguments listed one by one.
- `apply(thisArg, [arg1, arg2])`: calls immediately, arguments passed as an array.
- `bind(thisArg, ...args)`: does **not** call the function; it returns a new function with `this` bound, to be called later.

```js
const employee1 = { firstName: 'Alice', lastName: 'Smith' };
const employee2 = { firstName: 'Bob', lastName: 'Jones' };

function invite(greeting, question) {
  console.log(`${greeting} ${this.firstName} ${this.lastName}, ${question}`);
}

invite.call(employee1, 'Hello', 'how are you?');
invite.apply(employee2, ['Hello', 'where are you?']);

const inviteAlice = invite.bind(employee1);
inviteAlice('Hi', 'are you free later?');
```

Use `call`/`apply` to run a function now with a specific `this`; use `bind` to save a function to run later (for example as an event handler).

### IIFE (Immediately Invoked Function Expression)

A function that runs as soon as it is defined. Variables inside it are private to it.

```js
(function () {
  const about = 'I am private to this IIFE';
  console.log(about);
})();
// console.log(about); // ReferenceError: about is not defined
```

### Memoization

Caching the results of previous calls so repeated calls with the same input are fast.

```js
const memoAddition = () => {
  const cache = {};
  return (value) => {
    if (value in cache) {
      console.log('fetching from cache');
      return cache[value];
    }
    console.log('calculating result');
    const result = value + 20;
    cache[value] = result;
    return result;
  };
};

const addition = memoAddition();
console.log(addition(80)); // calculating result, 100
console.log(addition(80)); // fetching from cache, 100
```

### Closures

A closure is a function that remembers the variables of its outer scope, even after the outer function has finished executing.

```js
function outerFunction(outerVariable) {
  return function innerFunction(innerVariable) {
    console.log(`inner: ${innerVariable}, outer: ${outerVariable}`);
  };
}
const newFunction = outerFunction('outside');
newFunction('inside'); // inner: inside, outer: outside

// closures give private state
function createSecretHolder(secret) {
  return {
    getSecret: () => secret,
    setSecret: (newSecret) => {
      secret = newSecret;
    },
  };
}
const holder = createSecretHolder('initial secret');
console.log(holder.getSecret()); // "initial secret"
holder.setSecret('new secret');
console.log(holder.getSecret()); // "new secret"
```

## 7. Scope, hoisting and variables

### `let` vs `var` (vs `const`)

| | `var` | `let` | `const` |
| --- | --- | --- | --- |
| Scope | Function | Block | Block |
| Hoisted | Yes, initialised to `undefined` | Yes, but in the TDZ until declared | Same as `let` |
| Re-declare in same scope | Allowed | Error | Error |
| Re-assign | Allowed | Allowed | Not allowed |

```js
function userDetails(username) {
  if (username) {
    let age = 24;       // block-scoped: only inside this if
    var salary = 10000; // function-scoped: visible in the whole function
    console.log(age);   // 24
  }
  console.log(salary);  // 10000
  // console.log(age);  // ReferenceError: age is not defined
}
userDetails('Alice');
```

### Why prefer `let` in loops

Each loop iteration gets a new `let` binding, so callbacks see the right value. A `var` is shared by all iterations.

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log('let', i), 100); // 0, 1, 2
}

for (var j = 0; j < 3; j++) {
  setTimeout(() => console.log('var', j), 100); // 3, 3, 3
}
```

### Declaring the same variable in several `switch` cases

All `case` clauses share one block, so `let name` in two cases is a `SyntaxError` (redeclaration). Wrapping each case in braces gives each its own block.

```js
const x = 1;
switch (x) {
  case 1: {
    const name = 'Alice';
    console.log(name);
    // no break: falls through to case 2
  }
  case 2: {
    const name = 'Bob'; // allowed because of the braces
    console.log(name);
    break;
  }
}
// prints "Alice" then "Bob"
```

### Temporal Dead Zone (TDZ)

The time between entering a scope and the line where a `let`/`const` variable is declared. Accessing the variable in that zone throws a `ReferenceError`. `var` has no TDZ; it is `undefined` before its declaration.

```js
function temp() {
  console.log(temp3); // undefined (var is hoisted and initialised)
  try {
    console.log(temp1); // throws
  } catch (e) {
    console.log(e.message); // Cannot access 'temp1' before initialization
  }
  let temp1 = 1;
  var temp3 = 1;
}
temp();
```

### Hoisting

During compilation, declarations are moved ("hoisted") to the top of their scope. `var` declarations are hoisted and initialised to `undefined`; function declarations are hoisted completely, so they can be called before they appear.

```js
console.log(message); // undefined (declaration hoisted, assignment not)
var message = 'hoisted var';

greetUser('Good morning'); // works: function declarations are fully hoisted
function greetUser(text) {
  console.log(text);
}
```

### Global, function and block scope

```js
{
  let blockScoped = 'I am block-scoped';
  console.log(blockScoped); // OK inside the block
}
// console.log(blockScoped); // ReferenceError

{
  var functionScoped = 'I ignore blocks';
}
console.log(functionScoped); // "I ignore blocks"
```

### Global variables

A global variable is declared outside any function or block and is accessible everywhere.

- In browsers, global `var` declarations and function declarations become properties of `window`. Global `let` and `const` are global but are **not** properties of `window`.
- Assigning to an undeclared variable creates an accidental global in sloppy mode, and throws in strict mode. Avoid it.
- In Node.js, top-level variables in a module are scoped to that module; true globals live on `globalThis`.

```js
var globalVar = 'I am global';
let globalLet = 'I am global too';
console.log(globalVar, globalLet);
```

## 8. Prototypes, classes and OOP

### Prototype chain

Every object has an internal link to another object, its prototype. When a property is not found on an object, JavaScript looks it up along this chain until it reaches `null`. This is how inheritance works in JavaScript.

```js
function Animal(name) {
  this.name = name;
}
Animal.prototype.sayHello = function () {
  console.log(`Hello, I am ${this.name}`);
};

const lion = new Animal('lion');
lion.sayHello();                                       // found on Animal.prototype
console.log(Object.getPrototypeOf(lion) === Animal.prototype);            // true
console.log(Object.getPrototypeOf(Animal.prototype) === Object.prototype); // true
console.log(Object.getPrototypeOf(Object.prototype));                     // null (end of chain)
```

### Classes and inheritance

A class is a blueprint for creating objects (syntax over prototypes). Methods are written without the `function` keyword. `extends` sets up inheritance and `super()` calls the parent constructor.

```js
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  bark() {
    console.log(`${this.name} barks`);
  }
}

const myDog = new Dog('Buddy');
myDog.speak(); // Buddy makes a sound (inherited)
myDog.bark();  // Buddy barks
```

### Core OOP principles

**Encapsulation**: bundle data and methods together and hide internal state. `#field` is a truly private class field.

```js
class BankAccount {
  #balance;
  constructor(initialBalance) {
    this.#balance = initialBalance;
  }
  deposit(amount) {
    this.#balance += amount;
  }
  getBalance() {
    return this.#balance;
  }
}
const account = new BankAccount(1000);
account.deposit(500);
console.log(account.getBalance()); // 1500
```

**Abstraction**: expose what an object does, hide how.

```js
class Shape {
  calculateArea() {
    throw new Error('Method not implemented.');
  }
}
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  calculateArea() {
    return Math.PI * this.radius ** 2;
  }
}
console.log(new Circle(5).calculateArea()); // 78.53981633974483
```

**Inheritance**: reuse code from a parent class.

```js
class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }
  start() {
    console.log(`${this.brand} is starting...`);
  }
}
class Car extends Vehicle {
  constructor(brand, model) {
    super(brand);
    this.model = model;
  }
  start() {
    super.start();
    console.log(`${this.brand} ${this.model} is ready to drive.`);
  }
}
new Car('Toyota', 'Corolla').start();
```

**Polymorphism**: the same method name behaves differently in different subclasses.

```js
class Pet {
  sound() {
    console.log('Pet makes a sound');
  }
}
class Puppy extends Pet {
  sound() {
    console.log('Puppy barks');
  }
}
class Kitten extends Pet {
  sound() {
    console.log('Kitten meows');
  }
}
[new Puppy(), new Kitten()].forEach((pet) => pet.sound());
```

### Getters and setters

```js
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  get area() {
    return this.width * this.height;
  }
  set dimensions({ width, height }) {
    this.width = width;
    this.height = height;
  }
}
const rect = new Rectangle(10, 20);
console.log(rect.area); // 200
rect.dimensions = { width: 5, height: 15 };
console.log(rect.area); // 75
```

### Native, host and user-defined objects

- **Native objects** are defined by the ECMAScript specification and available in every environment: `Object`, `Array`, `String`, `Number`, `Function`, `Date`, `Math`, `JSON`, `Promise`, ...
- **Host objects** are provided by the environment: in browsers `window`, `document`, `localStorage`, `XMLHttpRequest`, `navigator`; in Node.js `process`, plus core modules such as `fs` and `http`. They are not available everywhere (there is no `document` in Node.js).
- **User-defined objects** are created by your own code.

```js
const person = {
  name: 'John',
  greet() {
    console.log('Hello, ' + this.name);
  },
};
person.greet(); // Hello, John
```

### Modules

Modules split code into smaller, reusable, maintainable files. Each module has its own scope, so names do not collide in the global scope, and code is imported only where it is needed.

```js
// math.js
export const add = (a, b) => a + b;
```

```js
// main.js
import { add } from './math.js';
console.log(add(2, 3)); // 5
```

## 9. Asynchronous JavaScript: callbacks and promises

### Callback functions

A callback is a function passed into another function as an argument, to be called later, for example when an asynchronous task finishes.

```js
function greeting(name) {
  console.log('hello', name);
}
function processUserInput(callback) {
  const name = 'Alice';
  callback(name);
}
processUserInput(greeting); // hello Alice
```

**Why callbacks?** JavaScript runs on a single thread. Callbacks let slow work (timers, network, file I/O) finish later without blocking other code. The same function can also be reused with different callbacks.

```js
function first() {
  setTimeout(() => console.log('first function called'), 1000);
}
function second() {
  console.log('second function called');
}
first();
second();
// second function called
// first function called  (one second later)
```

### Callback hell

Nesting callbacks for dependent asynchronous steps produces deeply indented code ("pyramid of doom") that is hard to read and handle errors in.

```js
function taskA(callback) {
  setTimeout(() => {
    console.log('Task A completed');
    callback();
  }, 1000);
}
function taskB(callback) {
  setTimeout(() => {
    console.log('Task B completed');
    callback();
  }, 1000);
}
function taskC() {
  setTimeout(() => console.log('Task C completed'), 1000);
}

taskA(() => {
  taskB(() => {
    taskC();
  });
});
```

The same flow with promises is flat:

```js
const delayLog = (message) =>
  new Promise((resolve) => {
    setTimeout(() => {
      console.log(message);
      resolve();
    }, 1000);
  });

delayLog('Task A completed')
  .then(() => delayLog('Task B completed'))
  .then(() => delayLog('Task C completed'))
  .then(() => console.log('All tasks completed'));
```

### What is a promise?

A promise is an object representing a value that will be available in the future: the result of an asynchronous operation, or the reason it failed. It is a small state machine with three states:

- **pending**: created, result not known yet
- **fulfilled**: the operation succeeded, with a value
- **rejected**: the operation failed, with a reason

Once fulfilled or rejected, a promise is **settled** and can never change state again; later calls to `resolve`/`reject` are ignored.

- `.then(onFulfilled)` handles the value
- `.catch(onRejected)` handles errors
- `.finally(fn)` runs either way

```js
const promise = new Promise((resolve, reject) => {
  const success = false;
  if (success) resolve('resolved');
  else reject(new Error('failed'));
});

promise
  .then((result) => console.log(result))
  .catch((error) => console.log(error.message)) // "failed"
  .finally(() => console.log('done'));

new Promise((resolve, reject) => {
  resolve('Success');
  resolve('Ignored');      // ignored: already settled
  reject('Also ignored');  // ignored
}).then(console.log);      // Success
```

### Promise chaining

Every `.then()` returns a **new** promise, so calls can be chained to run steps in sequence:

- if the callback returns a value, the next promise resolves with that value;
- if it throws, the next promise rejects;
- if it returns a promise, the next promise follows that promise.

```js
Promise.resolve(10)
  .then((value) => value * 2)                    // 20
  .then((value) => Promise.resolve(value + 10))  // 30
  .then(console.log);                            // 30
```

Benefits: steps run in order, no nested callbacks, and one `.catch()` at the end handles an error from any step.

### Promises vs callbacks

| | Callbacks | Promises |
| --- | --- | --- |
| Readability | Nested, hard to follow | Flat chains, or `async`/`await` |
| Error handling | Manual check at every level (`if (err)`) | Errors propagate to one `.catch()` |
| Combining tasks | Manual bookkeeping | `Promise.all`, `allSettled`, `race`, `any` |
| Learning curve | Simple concept | More concepts (states, chaining, microtasks) |

```js
// callbacks: manual error checking at every level
// doSomething((err, result) => {
//   if (err) return handleError(err);
//   doNextThing(result, (err2, result2) => {
//     if (err2) return handleError(err2);
//     doFinalThing(result2);
//   });
// });

// promises: errors propagate through the chain
// doSomething()
//   .then((result) => doNextThing(result))
//   .then((result2) => doFinalThing(result2))
//   .catch(handleError);
```

### `Promise.all()`

Takes an iterable of promises and returns one promise that:

- fulfils with an array of all the values, **in the same order as the input** (not the order they finished), once every promise has fulfilled;
- rejects as soon as **any** promise rejects, with that reason.

The operations run concurrently: they were already started when the promises were created, and `Promise.all` just waits for them. Use `Promise.allSettled()` if you need every result even when some fail.

```js
const p1 = new Promise((resolve) => setTimeout(resolve, 1000, 'Resolved 1'));
const p2 = new Promise((resolve, reject) => setTimeout(reject, 500, 'Rejected 2'));
const p3 = new Promise((resolve) => setTimeout(resolve, 1500, 'Resolved 3'));

Promise.all([p1, p2, p3])
  .then((results) => console.log(results)) // not reached
  .catch((error) => console.log(error));   // "Rejected 2"
```

### `Promise.race()`

Settles as soon as the **first** input promise settles, with that promise's value or reason. Which one wins depends on timing, not on its position in the array. Common uses: timeouts, and taking the fastest of several sources.

```js
const slow = new Promise((resolve) => setTimeout(() => resolve('slow resolved'), 3000));
const fast = new Promise((resolve) => setTimeout(() => resolve('fast resolved'), 1000));

Promise.race([slow, fast]).then(console.log); // "fast resolved"

// timeout pattern
const timeout = (ms) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error('Timed out')), ms));
Promise.race([slow, timeout(2000)]).catch((e) => console.log(e.message)); // "Timed out"
```

## 10. Strict mode

Strict mode (ES5) opts into a restricted version of JavaScript that turns silent mistakes into errors and blocks some unsafe or confusing features.

**How to enable it**

```js
'use strict'; // first statement of a script: the whole file is strict

function example() {
  'use strict'; // first statement of a function: only this function is strict
}
```

ES modules and `class` bodies are always strict.

**What changes**

```js
'use strict';

// 1. Assigning to an undeclared variable throws instead of creating a global
// undeclaredVar = 3.14; // ReferenceError: undeclaredVar is not defined

// 2. Writing to a read-only property throws instead of failing silently
const frozen = Object.freeze({ name: 'Alice' });
// frozen.name = 'Bob'; // TypeError: Cannot assign to read only property 'name'

// 3. Duplicate parameter names are a SyntaxError
// function sum(a, a) {}

// 4. `this` is undefined in a plain function call (not the global object)
function show() {
  console.log(this);
}
show(); // undefined
```

Other effects: `delete` on a non-configurable property throws, octal literals such as `010` are not allowed, and `with` is forbidden.

## 11. Browser APIs

> The examples in this section run in a browser, not in Node.js.

### `window` vs `document`

| | `window` | `document` |
| --- | --- | --- |
| Represents | The browser window or tab | The HTML page loaded in that window (the DOM) |
| Scope | The global object in browsers | A property of `window` (`window.document`) |
| Purpose | Browser environment: location, timers, history, storage, dialogs | Reading and changing page structure and content |
| Examples | `window.location`, `window.alert()`, `setTimeout()` | `document.getElementById()`, `document.body`, `document.title` |

### Web storage: `localStorage` and `sessionStorage`

- **`localStorage`** keeps data with no expiry; it survives closing and reopening the browser.
- **`sessionStorage`** keeps data only for the page session; it is cleared when the tab is closed.

Both store strings, per origin, with a few megabytes of space (usually around 5 MB), compared with about 4 KB for a cookie. They are not sent to the server with every request, which saves bandwidth and helps offline use in single-page apps.

```js
localStorage.setItem('name', 'Alice');
console.log(localStorage.getItem('name')); // "Alice"
localStorage.removeItem('name');
localStorage.clear();

sessionStorage.setItem('name', 'Alice');
console.log(sessionStorage.getItem('name'));
sessionStorage.removeItem('name');
```

### Checking for Web Storage and Web Worker support

```js
const storageSupport =
  typeof Storage !== 'undefined' ? 'Web Storage is supported' : 'Web Storage is not supported';
const workerSupport =
  typeof Worker !== 'undefined' ? 'Web Workers are supported' : 'Web Workers are not supported';
console.log(storageSupport, workerSupport);
```

### The `storage` event

Fired on **other** tabs/windows of the same origin when a key in `localStorage` is added, changed or removed. It does not fire in the tab that made the change.

```html
<button onclick="modifyStorage()">Modify localStorage</button>
<script>
  window.addEventListener('storage', (event) => {
    console.log('key', event.key);
    console.log('old value', event.oldValue);
    console.log('new value', event.newValue);
    console.log('url', event.url);
  });

  function modifyStorage() {
    localStorage.setItem('eKey', 'eValue-' + Date.now());
  }
</script>
```

### Cookies

Cookies are small pieces of data the browser stores for a site and sends back to the server with every request. They are used for sessions and authentication, remembering users and preferences.

Options you can set:

- `expires=<date>` or `max-age=<seconds>`: lifetime (without them the cookie is deleted when the browser closes)
- `domain` and `path`: where the cookie is sent
- `Secure`: only sent over HTTPS
- `HttpOnly` (set by the server only): JavaScript cannot read it, which protects session cookies from XSS
- `SameSite=Strict|Lax|None`: limits cross-site sending (CSRF protection)

```js
// set a cookie that expires in 7 days
const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
document.cookie = `username=JohnDoe; expires=${expires.toUTCString()}; path=/`;

// delete a cookie by setting an expiry date in the past
document.cookie = 'username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
```

### IndexedDB

IndexedDB is a browser database for large amounts of structured data, including files and blobs. Its API is asynchronous and event-based. Example as a React component:

```jsx
import { useEffect } from 'react';

const IndexedDbExample = () => {
  useEffect(() => {
    const request = indexedDB.open('demoDB', 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      db.createObjectStore('items', { keyPath: 'id' });
      console.log('database setup complete');
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction('items', 'readwrite');
      const store = transaction.objectStore('items');
      store.put({ id: 1, name: 'item 1' });
      store.put({ id: 2, name: 'item 2' });
      transaction.oncomplete = () => console.log('transaction completed');
      transaction.onerror = (e) => console.log('transaction error', e.target.error);
    };

    request.onerror = (event) => console.log('open error', event.target.error);
  }, []);

  return (
    <div>
      <h1>IndexedDB Example</h1>
      <p>Check the console for IndexedDB operations.</p>
    </div>
  );
};

export default IndexedDbExample;
```

### Service workers

A service worker is a script that the browser runs in the background, separate from the page. It sits between the page and the network, which enables:

- **offline mode**: cache files and data so the app works without a connection;
- **push notifications**, even when the page is closed;
- **background sync**.

```js
// sw.js
const CACHE = 'my-cache-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(['/', '/index.html', '/main.js'])),
  );
});

self.addEventListener('activate', (event) => {
  // delete old caches
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name))),
    ),
  );
});

self.addEventListener('fetch', (event) => {
  // serve from cache, fall back to the network
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request)),
  );
});

// in the page: navigator.serviceWorker.register('/sw.js');
```

### `postMessage`

`window.postMessage` enables safe communication between windows or iframes, including across different origins.

```html
<!-- parent.html -->
<h1>Parent window</h1>
<iframe id="childFrame" src="child.html" width="400" height="200"></iframe>
<button onclick="sendMessage()">Send message to child</button>
<script>
  function sendMessage() {
    const iframe = document.getElementById('childFrame');
    // in production pass the exact target origin instead of '*'
    iframe.contentWindow.postMessage('hello from the parent window', '*');
  }
  window.addEventListener('message', (event) => {
    console.log('parent received:', event.data);
  });
</script>
```

```html
<!-- child.html -->
<h1>Child window</h1>
<p id="messageDisplay">waiting for message</p>
<script>
  window.addEventListener('message', (event) => {
    // in production check event.origin before trusting the data
    document.getElementById('messageDisplay').textContent = event.data;
    event.source.postMessage('Hello from the child window!', event.origin);
  });
</script>
```

### Server-Sent Events (SSE)

SSE lets a server push updates to the browser over a single long-lived HTTP connection. Unlike WebSockets, it is one-way (server to client). Uses: notifications, live scores, stock prices.

Server (Express):

```js
const express = require('express');
const app = express();

app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  res.write('data: Welcome to Server-Sent Events!\n\n');
  const intervalId = setInterval(() => {
    res.write(`data: Current time is ${new Date().toISOString()}\n\n`);
  }, 3000);

  req.on('close', () => {
    clearInterval(intervalId);
    res.end();
  });
});

app.listen(5000, () => console.log('SSE server running on port 5000'));
```

Client:

```html
<h1>Server-Sent Events</h1>
<div id="messages"></div>
<script>
  if (typeof EventSource === 'undefined') {
    console.log('Server-Sent Events are not supported in this browser.');
  } else {
    const eventSource = new EventSource('http://localhost:5000/events');

    eventSource.onopen = () => console.log('Connection established.');
    eventSource.onmessage = (event) => {
      const p = document.createElement('p');
      p.textContent = event.data;
      document.getElementById('messages').appendChild(p);
    };
    eventSource.onerror = (error) => {
      console.error('EventSource error:', error);
      eventSource.close();
    };
    // named events sent by the server with "event: customEvent"
    eventSource.addEventListener('customEvent', (event) => console.log(event.data));
  }
</script>
```

SSE events: `open` (connection established), `message` (messages without an `event:` field), `error`, and any custom event names the server sends.

### History API

`window.history` lets you navigate the session history of the current tab.

```js
console.log(window.history.length); // number of entries in this tab's history
window.history.back();      // like the browser back button
window.history.forward();   // like the forward button
window.history.go(-2);      // back two pages
window.history.go(0);       // reload
// history.pushState(state, '', '/new-url') and replaceState() change the URL without reloading
```

### Detecting Caps Lock

```html
<input type="password" id="password" placeholder="Enter your password" />
<p id="capsWarning" style="color: red; display: none;">Caps Lock is ON</p>
<script>
  const input = document.getElementById('password');
  const warning = document.getElementById('capsWarning');
  const update = (event) => {
    warning.style.display = event.getModifierState('CapsLock') ? 'block' : 'none';
  };
  input.addEventListener('keydown', update);
  input.addEventListener('keyup', update);
</script>
```

### Event flow: capturing, target and bubbling

When an event fires, it travels through the DOM in three phases:

1. **Capturing phase**: from `window` down through the ancestors to the target.
2. **Target phase**: the event reaches the element that was clicked.
3. **Bubbling phase**: the event bubbles back up from the target to `window`.

Listeners run in the bubbling phase by default; pass `true` (or `{ capture: true }`) to listen in the capturing phase. `event.stopPropagation()` stops the event travelling further.

```html
<div id="parent">
  <button id="child">Click Me</button>
</div>
<script>
  const parent = document.getElementById('parent');
  const child = document.getElementById('child');

  parent.addEventListener('click', () => console.log('Captured at parent'), true);
  child.addEventListener('click', () => console.log('Clicked on the button (target)'));
  parent.addEventListener('click', () => console.log('Bubbled up to parent'));

  child.click();
  // Captured at parent
  // Clicked on the button (target)
  // Bubbled up to parent
</script>
```

### Submitting a form from JavaScript

`form.submit()` sends the form directly. It does **not** fire the `submit` event and skips HTML constraint validation. `form.requestSubmit()` behaves like clicking the submit button: it validates and fires `submit` handlers.

```html
<form id="myForm" action="/submit" method="POST">
  <input type="text" name="name" placeholder="Enter your name" required>
  <input type="email" name="email" placeholder="Enter your email">
  <button type="submit">Submit</button>
</form>
<script>
  const form = document.getElementById('myForm');
  // form.submit();        // no validation, no submit event
  // form.requestSubmit(); // validates and fires the submit event
</script>
```

### Operating system details

```js
console.log(navigator.userAgent); // full browser/OS string (can be spoofed)
console.log(navigator.platform);  // e.g. "Win32", "MacIntel" (deprecated but still available)
console.log(navigator.language);  // e.g. "en-US"
console.log(navigator.hardwareConcurrency); // number of logical CPU cores

function getOperatingSystem() {
  const ua = navigator.userAgent;
  if (ua.includes('Windows NT')) return 'Windows';
  if (ua.includes('Android')) return 'Android';
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS';
  if (ua.includes('Macintosh')) return 'macOS';
  if (ua.includes('Linux')) return 'Linux';
  return 'Unknown OS';
}
console.log(getOperatingSystem());
```

Android is checked before Linux because Android user agents also contain "Linux".

### `DOMContentLoaded` vs `load`

- **`DOMContentLoaded`** fires when the HTML has been fully parsed and the DOM is built (deferred scripts have run), without waiting for images, stylesheets or iframes. Use it to attach event listeners and modify the DOM as early as possible.
- **`load`** fires on `window` when the whole page, including images, stylesheets, scripts and iframes, has finished loading. Use it when you need sizes of images or everything to be ready.

```js
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM completely loaded and parsed');
});

window.addEventListener('load', () => {
  console.log('Page and all resources are fully loaded');
});
```

### Attributes vs properties

- **Attributes** are written in the HTML markup. Read and change them with `getAttribute()` / `setAttribute()`.
- **Properties** belong to the DOM object in memory and reflect the element's **current** state. For example, typing in an input changes `input.value` but not the `value` attribute (which keeps the initial value).

```html
<input type="text" id="myInput" value="Hello">
<script>
  const input = document.getElementById('myInput');
  input.value = 'World';
  console.log(input.value);                 // "World"  (property: current value)
  console.log(input.getAttribute('value')); // "Hello"  (attribute: initial value)
</script>
```

### Same-origin policy

The same-origin policy is a browser security rule: a script loaded from one origin cannot read data from another origin. An **origin** is the combination of:

- protocol (`http` / `https`)
- domain (`example.com`)
- port (`80`, `443`, `3000`, ...)

`https://example.com` and `https://api.example.com` are different origins, and so are `http://localhost:3000` and `http://localhost:5000`. Controlled ways to communicate across origins include CORS (server-side headers) and `postMessage`.

### `encodeURI` vs `encodeURIComponent`

```js
const url = 'https://example.com/search?q=javascript developer&page=1';

// encodeURIComponent escapes every reserved character (: / ? & = ...).
// Use it for a single query parameter value.
const encoded = encodeURIComponent(url);
console.log(encoded);
console.log(decodeURIComponent(encoded) === url); // true

// encodeURI keeps the URL structure (: / ? & =) and only escapes characters
// that are not allowed in a URL, such as spaces.
const encodedUri = encodeURI(url);
console.log(encodedUri); // https://example.com/search?q=javascript%20developer&page=1
console.log(decodeURI(encodedUri) === url); // true
```

## 12. Miscellaneous

### Comments in JavaScript

```js
// single-line comment

/*
  multi-line comment
*/
```

### JavaScript vs ASP script

JavaScript in the browser is client-side: it runs on the user's machine without a round trip to the server, so it responds faster to user actions. Classic ASP is a server-side technology; every action needs a request to the server.

### Negative infinity

`-Infinity` is a number smaller than any other number, for example the result of dividing a negative number by zero.

```js
console.log(-10 / 0);                                     // -Infinity
console.log(Number.NEGATIVE_INFINITY === -Infinity);      // true
```

### Who created JavaScript?

Brendan Eich created JavaScript at Netscape in 1995.

### Breaking a string over several lines

Use `\n` for a line break inside the string, a template literal for multi-line text, or `+` to split a long literal across source lines (see [Strings](#2-strings)).

```js
console.log('A computer science portal\nfor geeks');
```

### Is JavaScript interpreted or compiled?

Traditionally JavaScript is called an **interpreted** language: there is no separate compile step and the engine runs the source code directly. Modern engines (V8 in Chrome and Node.js, SpiderMonkey in Firefox) use **Just-in-Time (JIT) compilation**: code is first interpreted (or compiled to bytecode), and frequently executed "hot" code is compiled to optimised machine code while the program runs. So JavaScript is best described as JIT-compiled: flexible like an interpreted language, fast like a compiled one.
