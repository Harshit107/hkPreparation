JAVASCRIPT EXECUTION
CONTEXT

Complete Master Guide | Beginner-friendly explanations + deep technical walkthroughs

Coverage commitment: This guide follows all seven sections in your syllabus. Every bullet is addressed, including IIFE,
browser vs Node.js differences, stack traces, environment records, realms, and strict mode.

Learn the mental model, trace the code, draw the environments, and explain the behavior in your

own words.

JavaScript Execution Context — Complete Master Guide

Page 1

How to study this guide

Read each topic in three passes: (1) plain-language meaning, (2) technical rule, and (3) code trace. Before reading an
answer, predict the output. Then draw which context is active and where each identifier is found.

For a beginner: Focus on the analogy and the step-by-step trace first.

For a working developer: Pay attention to lexical environments, declaration instantiation, `this`, and async
scheduling.

For interviews: Practise explaining the reason for an output, not merely stating the output.

The central mental model

An execution context is the runtime's bookkeeping model for executing code. The call stack tracks active contexts. Lexical
environments help resolve variable names. The value of `this` follows separate binding rules. Asynchronous callbacks are
scheduled by the host and run when the runtime gives them a turn.

1. Execution Context Fundamentals

1.1 What is an Execution Context?

A simple analogy: imagine a worker handling one task at a desk. The worker needs the task instructions, the notes and
tools available for that task, a way to find information in a shared filing cabinet, and a record of who the task is being
performed for. An execution context is the JavaScript model for the information needed while a piece of code runs.

Technically, an execution context is a specification-defined structure that holds the state needed to evaluate code. It
includes, among other things, the current lexical environment, variable environment, and relevant `this` binding.

const rate = 3;

function calculate(price) {
  const total = price * rate;
  return total;
}

calculate(10); // 30

When `calculate(10)` is invoked, JavaScript needs to know the parameter `price`, local binding `total`, the outer binding
`rate`, and the function's current `this` rules. The function call has its own execution context, while the global code has its
global context.

1.2 Why does JavaScript need an Execution Context?

To keep local variables and parameters separate between function calls.

To know where to resume when a nested function returns.

To resolve identifiers using lexical scope.

To apply the correct `this` rules.

To support predictable execution of nested and recursive functions.

Without this bookkeeping, two calls to the same function could overwrite each other's local state, and the runtime would
not know which caller should resume after a nested call.

1.3 Types of Execution Context

Global Execution Context (GEC)

The global execution context is established for top-level script or module evaluation. It provides the outermost
environment for the code. A program commonly starts with one such context for the code being evaluated.

const product = "Notebook";
var quantity = 2;

JavaScript Execution Context — Complete Master Guide

Page 2

(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
function show() {
  console.log(product, quantity);
}
show();

The global environment contains top-level declarations. Calling `show` creates another context above the global context
on the call stack.

Function Execution Context (FEC)

Each function invocation gets a fresh function execution context. A function definition alone does not create a running
function context; invoking the function does.

function greet(name) {
  const message = `Hello ${name}`;
  console.log(message);
}
greet("Mina");
greet("Arun");

The two invocations have distinct parameter and local bindings. The first call's `name` does not get overwritten by the
second call's `name`.

Eval Execution Context

Direct use of `eval()` evaluates source text in a special way governed by strict-mode and lexical-scope rules. In non-strict
direct eval, some declarations can affect the caller's variable environment; strict direct eval has more isolated declaration
behavior. Indirect eval runs as global code. `eval` is generally best avoided because it complicates scope reasoning and
can introduce security and optimization problems.

const x = 10;
eval("console.log(x)"); // direct eval can read surrounding lexical binding

Do not assume all eval forms behave identically. Direct versus indirect eval and strict versus non-strict mode matter.

1.4 Execution Context lifecycle

A useful lifecycle model is: create or establish the context; set up its environments and bindings; execute code; suspend
or resume where applicable; and eventually leave the active stack when evaluation completes. A closure can keep an
environment reachable after the creating function's context is no longer active.

Global context
    |
    +-- call outer()  -> outer context pushed
            |
            +-- call inner() -> inner context pushed
            |
            +-- inner returns -> inner popped
    |
    +-- outer returns -> outer popped
Global context remains

1.5 Creation Phase vs Execution Phase

Creation/setup phase: the runtime establishes the context's environment, bindings, outer-environment relationship, and
`this` behavior. Execution phase: statements are evaluated in order, assignments happen, and function calls occur.

console.log(score); // undefined
var score = 7;
console.log(score); // 7

The `var` binding is initialized to `undefined` during declaration setup. The assignment of 7 happens later when execution
reaches that statement. The two-phase explanation is a teaching model; the specification describes the precise
declaration-instantiation algorithms.

1.6 How JavaScript creates an execution context

The engine parses and validates the source (including syntax and early errors).

(cid:127) When code is evaluated, the runtime establishes the appropriate execution context.

JavaScript Execution Context — Complete Master Guide

Page 3

(cid:127)
It creates or selects the lexical and variable environments for that code.

Declarations are instantiated according to their kind and scope.

The context is made current while its code is evaluated.

(cid:127) When a function call completes, control returns to its caller and the completed call is no longer active on the stack.

1.7 Execution context structure

Part

Beginner meaning

Purpose

Lexical Environment

The current scope and its parent link

Resolves identifiers and supports lexical scope

Variable Environment

Environment associated with var declarations

Tracks var-style bindings for the context

This Binding

The current this value

Provides this according to the call form and function kind

These are abstract specification concepts, not three ordinary JavaScript objects that developers can directly inspect. In
modern ECMAScript, an execution context has additional fields and details.

2. Memory Creation & Hoisting

2.1 Memory allocation during creation

Before normal statements execute, declarations are processed according to their rules. This is why some names are
available before the declaration's visible line and others throw an error. Avoid the misleading picture that JavaScript
simply moves every declaration to the top.

console.log(a); // undefined
var a = 12;

hello(); // works
function hello() {
  console.log("hello");
}

Conceptually, the `var` binding is created and initialized to undefined, while the function declaration is initialized with the
function. The later assignment to `a` happens during statement execution.

2.2 Variable Environment and Lexical Environment

The lexical environment is the mechanism used for name resolution and block-level lexical bindings. The variable
environment is the environment associated with `var` declarations for a context. In simple function examples they may
appear similar; block declarations and nested scopes reveal why the distinction exists.

function demo() {
  var a = 1;
  if (true) {
    let b = 2;
    var c = 3;
  }
  console.log(a, c); // 1 3
  // console.log(b); // ReferenceError
}
demo();

`var c` belongs to the function's variable environment, so it is accessible after the block. `let b` belongs to the block's
lexical environment and is not accessible outside it.

2.3 var hoisting

console.log(score); // undefined
var score = 100;
console.log(score); // 100

A `var` binding is initialized to undefined during setup. The assignment to 100 occurs when execution reaches it. `var` is
function-scoped (or global-script scoped at top level), not block-scoped.

JavaScript Execution Context — Complete Master Guide

Page 4

(cid:127)
(cid:127)
(cid:127)
2.4 let and const hoisting

{
  // console.log(level); // ReferenceError: TDZ
  let level = 4;
  const limit = 8;
  console.log(level, limit);
}

The bindings are created when the block's environment is established, but they are uninitialized until execution reaches
their declarations. This period is the Temporal Dead Zone. `const` must be initialized at declaration and its binding cannot
be reassigned.

2.5 Temporal Dead Zone (TDZ)

TDZ is the interval from entering the scope until the lexical declaration is evaluated. Accessing the binding in this interval
throws a ReferenceError. The binding is not absent; it exists but is uninitialized.

{
  // TDZ for item begins on entering this block
  // console.log(item); // ReferenceError
  let item = "ready";
  console.log(item); // ready
}

2.6 Function declaration hoisting

run();

function run() {
  console.log("running");
}

A function declaration is initialized during declaration instantiation, so the function can normally be called before its
textual position within the same scope.

2.7 Function expression hoisting

say(); // TypeError: say is not a function

var say = function () {
  console.log("hello");
};

The `var say` binding exists and initially contains undefined. The function expression is evaluated and assigned only
when execution reaches the assignment. Calling undefined produces a TypeError.

2.8 Arrow function hoisting

start(); // TypeError

var start = () => console.log("start");

An arrow function assigned to a variable follows the variable's declaration rules. It is not hoisted as an initialized function
declaration. With `let` or `const`, an early access instead hits the TDZ and throws ReferenceError.

2.9 undefined vs not defined vs TDZ

Case

Meaning

Typical result

Declared var, not assigned

Binding exists with value undefined

Reading returns undefined

No accessible binding

Identifier cannot be resolved

ReferenceError: is not defined

let/const before declaration

Binding exists but is uninitialized

ReferenceError due to TDZ

2.10 Why let/const differ from var

`var` is function-scoped and initialized to undefined during setup.

JavaScript Execution Context — Complete Master Guide

Page 5

(cid:127)
`let` and `const` are block-scoped and remain uninitialized during the TDZ.

`let` can be reassigned; `const` cannot be reassigned.

Lexical declarations help catch use-before-initialization errors and reduce accidental scope leakage.

A const object can still be mutated: `const user = {}; user.name = 'Asha'` is allowed. The binding is constant; the object itself is
not automatically frozen.

3. Call Stack

3.1 What is the Call Stack?

The call stack is a last-in, first-out structure that tracks active function calls. Think of a stack of trays: the last tray placed
on top is the first one taken off. A function that calls another function waits for that inner call to return.

3.2 Push and pop

function alpha() {
  beta();
}
function beta() {
  gamma();
}
function gamma() {
  console.log("inside gamma");
}
alpha();

Event

Program begins

alpha called

beta called

gamma called

gamma returns

beta returns

alpha returns

Stack from bottom to top

Global

Global ﬁ alpha

Global ﬁ alpha ﬁ beta

Global ﬁ alpha ﬁ beta ﬁ gamma

Global ﬁ alpha ﬁ beta

Global ﬁ alpha

Global

3.3 Global context in the call stack

The global or script evaluation context is the base context while that code is running. Function calls are placed above it.
When functions return, their active contexts are removed and the caller resumes.

3.4 Function invocation and stack management

Calling a function creates an invocation with its own parameters and local bindings. The runtime records where execution
should resume in the caller. Returning a value completes that invocation and hands the value back to the caller.

function add(a, b) {
  return a + b;
}
const result = add(2, 3); // caller resumes with 5

3.5 Nested function execution

function parent() {
  const label = "P";
  function child() {
    console.log(label);
  }
  child();
  console.log("parent resumes");

JavaScript Execution Context — Complete Master Guide

Page 6

(cid:127)
(cid:127)
(cid:127)
}
parent();

The child call is placed above parent on the stack. It can resolve `label` through its outer lexical environment. When child
finishes, parent resumes at the next statement.

3.6 Recursion

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(4)); // 24

Each recursive invocation has its own `n` parameter and active call. For factorial(4), the calls descend through 4, 3, 2, 1;
then return values unwind back through the stack.

3.7 Stack overflow

If calls keep nesting without returning, the stack can exceed the implementation's limit. JavaScript engines commonly
report a RangeError such as Maximum call stack size exceeded. Infinite recursion is a common cause.

function neverStops() {
  neverStops();
}
// neverStops(); // eventually overflows the call stack

3.8 Stack trace debugging

A stack trace is a report of the call path associated with an error. It often shows the error location and the chain of
function calls that led there. Read it from the failure site outward to understand who called the failing function.

function parseAge(value) {
  return Number(value.trim());
}
function createProfile(input) {
  return parseAge(input.age);
}
createProfile({ age: null }); // TypeError

The trace helps identify `parseAge` as the failing function and `createProfile` as its caller. Source maps can map
bundled/minified code back to authored source.

3.9 Execution Context vs Call Stack

Execution Context

Call Stack

Describes the state needed to execute code

Tracks active calls and their return order

Contains environment and this-related state

Contains references to currently active execution contexts

One context is current at a time in a given execution flow

Can contain multiple nested calls

4. Scope & Lexical Environment

4.1 Global Scope

A binding declared at the top level of a script or module is in that code's top-level scope. The exact relationship with the
global object differs between classic scripts, modules, and Node.js module systems.

const app = "Portal";
function launch() {
  console.log(app);
}
launch();

4.2 Function Scope

JavaScript Execution Context — Complete Master Guide

Page 7

A variable declared with `var`, `let`, or `const` inside a function is local to the function, although `let` and `const` can have
even narrower block scope inside it.

4.3 Block Scope

if (true) {
  let inside = "yes";
  const fixed = 10;
  var outside = "visible";
}
console.log(outside); // visible in same function/global var scope
// console.log(inside); // ReferenceError

A block is commonly a pair of braces used by `if`, `for`, or a standalone block. `let` and `const` are limited to the block;
`var` is not.

4.4 Lexical Scope

Lexical scope means a function's outer variable access is determined by where the function is defined in source code. It
does not change just because the function is called from a different location.

const message = "global";
function makePrinter() {
  const message = "inside maker";
  return function printer() {
    console.log(message);
  };
}
const printer = makePrinter();
printer(); // inside maker

4.5 Scope Chain and Outer Environment Reference

Each lexical environment has an outer-environment reference. If an identifier is not found in the current environment,
lookup proceeds to its outer environment, then the next, until a binding is found or the chain ends.

const country = "India";
function region() {
  const state = "Maharashtra";
  function city() {
    const town = "Pune";
    console.log(town, state, country);
  }
  city();
}
region();

Lookup path for `country`: city environment ﬁ region environment ﬁ global environment. Lookup stops at the first matching
binding.

4.6 Variable Resolution

Resolve the identifier in the current lexical environment.

If absent, follow the outer-environment reference.

Continue until a matching binding is found.

If no binding exists, throw a ReferenceError when the unresolved identifier is evaluated (with special rules for typeof).

let amount = 10;
function bill() {
  let amount = 20;
  function print() {
    console.log(amount); // 20: nearest binding
  }
  print();
}
bill();

4.7 Shadowing

JavaScript Execution Context — Complete Master Guide

Page 8

(cid:127)
(cid:127)
(cid:127)
(cid:127)
Shadowing occurs when an inner scope declares a binding with the same name as an outer binding. The inner binding is
selected inside its scope; the outer binding still exists.

const status = "global";
function check() {
  const status = "local";
  console.log(status); // local
}
check();
console.log(status); // global

4.8 Variable Shadowing vs Illegal Shadowing

Shadowing is normally legal when the declarations belong to distinct nested scopes. Illegal shadowing refers to
declaration combinations that conflict under the language's rules.

let item = "outer";
{
  let item = "inner"; // legal shadowing
  console.log(item);
}

function example() {
  let value = 1;
  {
    // var value = 2; // SyntaxError: var would conflict with the lexical binding
  }
}

A `var` declaration cannot cross a lexical declaration of the same name in a conflicting scope arrangement. Also,
redeclaring `let` or `const` in the same scope is a syntax error. Exact legality depends on the scope nesting and
declaration types.

4.9 Lexical Environment vs Variable Environment

A lexical environment is used to resolve names and represent nested lexical scopes. A variable environment is the
environment associated with `var` declarations for an execution context. Both are abstract specification structures;
developers generally reason about their observable behavior rather than inspect them directly.

4.10 Closures and lexical environments

A closure is possible because a function retains access to the lexical environment in which it was created. The
environment stays reachable while the function can still use it.

function makeWallet() {
  let balance = 0;
  return {
    deposit(amount) { balance += amount; },
    getBalance() { return balance; }
  };
}
const wallet = makeWallet();
wallet.deposit(50);
console.log(wallet.getBalance()); // 50

The returned methods share the same `balance` binding. This is a practical example of private state.

5. this Binding

5.1 The main rule

For ordinary functions, `this` is generally determined by the call form. Ask: how was the function called? Arrow functions
are the exception: they capture `this` from their surrounding lexical context.

5.2 Global this

There is no single universal global `this` result. In a browser classic script, top-level `this` is generally `window`. In an ES
module, top-level `this` is `undefined`. In Node.js CommonJS, top-level `this` is generally `module.exports`; in Node.js ES
modules it is `undefined`.

JavaScript Execution Context — Complete Master Guide

Page 9

Environment

Browser classic script

Browser ES module

Top-level this (typical)

window

undefined

Node.js CommonJS module

module.exports

Node.js ES module

undefined

5.3 this inside regular functions

function show() {
  console.log(this);
}
show();

In strict mode, a plain call such as `show()` gives `this === undefined`. In non-strict ordinary functions, the language may
substitute the global object. Modules are strict by default. A method call supplies its receiver as `this`.

5.4 this inside arrow functions

const team = {
  name: "Platform",
  regular() {
    const arrow = () => console.log(this.name);
    arrow();
  }
};
team.regular(); // Platform

The arrow function captures `this` from `regular`, whose method call receiver is `team`. The arrow does not create a new
`this` binding. This is useful for callbacks nested inside methods.

5.5 this in object methods

const user = {
  name: "Ravi",
  print() { console.log(this.name); }
};
user.print(); // Ravi

The receiver to the left of the dot is the object used for `this` in this call. Extracting the method into a variable loses that
call-site receiver.

5.6 this in constructors

function User(name) {
  this.name = name;
}
const u = new User("Asha");
console.log(u.name); // Asha

The `new` operator creates a new object, links it to the constructor's prototype, calls the constructor with the new object
as `this`, and returns the new object unless the constructor explicitly returns another object.

5.7 Explicit binding: call, apply, bind

function describe(city, country) {
  console.log(`${this.name} — ${city}, ${country}`);
}
const person = { name: "Mina" };

describe.call(person, "Pune", "India");
describe.apply(person, ["Pune", "India"]);

const later = describe.bind(person, "Pune");
later("India");

JavaScript Execution Context — Complete Master Guide

Page 10

Method

Behavior

call(thisArg, a, b)

Invokes now; arguments passed one by one

apply(thisArg, [a, b])

Invokes now; arguments passed as an array-like list

bind(thisArg, a)

Returns a new bound function; does not invoke now

Bound functions cannot have their `this` replaced by a later ordinary call or another bind in the usual way. Arrow functions
ignore call/apply/bind attempts to set their own `this` because they have no own `this` binding.

5.8 this in event handlers

In a browser, when a regular function is used as an event listener, `this` is commonly the element to which the listener is
attached, matching `event.currentTarget`. Arrow listeners do not get this special receiver; they capture outer `this`. The
event object also provides `event.target` (the original event target) and `event.currentTarget` (the element whose listener
is running).

button.addEventListener("click", function (event) {
  console.log(this === event.currentTarget); // true
});

button.addEventListener("click", (event) => {
  // `this` is inherited from surrounding scope, not the button
});

5.9 this in strict mode

Strict mode prevents the automatic substitution of the global object for `this` in a plain function call. Therefore, a plain call
gives undefined. It also forbids certain error-prone legacy behaviors. Modules and class bodies are strict automatically.

5.10 this in Node.js vs browser

Separate top-level `this` from function-call `this`. Browser event listeners have DOM-specific receiver behavior; Node.js
has no browser DOM by default. Node CommonJS wraps modules in a function, which affects top-level `this`; ES
modules follow module semantics and strict mode. Always identify the runtime, module type, and call form before
predicting output.

6. Advanced Execution Concepts

6.1 Closures and persistent lexical environments

When an inner function escapes its outer function, the bindings it needs remain reachable. This is sometimes described
as a persistent lexical environment. It does not mean every local variable is kept forever: unreachable objects and
environments can be garbage-collected.

function makeMultiplier(factor) {
  return number => number * factor;
}
const double = makeMultiplier(2);
console.log(double(8)); // 16

6.2 Function execution context with closures

Calling a closure still creates a new function execution context for that invocation. The new context has its own
parameters and locals, while its lexical environment chain includes the retained outer environment.

function createAdder(x) {
  return function add(y) {
    return x + y;
  };
}
const add5 = createAdder(5);
console.log(add5(3)); // 8

On `add5(3)`, the active context has `y = 3`. It looks outward to the retained environment and finds `x = 5`.

JavaScript Execution Context — Complete Master Guide

Page 11

6.3 Immediately Invoked Function Expression (IIFE)

An IIFE is a function expression that is created and invoked immediately. Historically, it was commonly used to create a
private scope before `let`, `const`, and modules were widely available. It remains useful in some patterns, but modern
code often uses block scope or modules instead.

(function () {
  const secret = "private";
  console.log("runs immediately");
})();

// console.log(secret); // ReferenceError

The parentheses make the function parse as an expression, and the final `()` invokes it. Arrow-function IIFEs are also
possible:

(() => {
  const temporary = 42;
  console.log(temporary);
})();

6.4 Execution context in asynchronous code

Starting asynchronous work does not usually keep the initiating function's execution context sitting on the call stack until
the work finishes. The function can return. Later, when the host schedules the callback, the callback runs as a new
function invocation with its own context. A closure can preserve access to variables from the earlier function.

function requestData() {
  const requestId = "R-17";
  setTimeout(() => {
    console.log("completed", requestId);
  }, 0);
}
requestData();
console.log("caller continues");

The outer function returns; the caller continues. Later the timer callback runs and can still read `requestId` because it
closes over that binding.

6.5 Event loop vs call stack

The call stack is where JavaScript function calls execute. The event loop is part of the host scheduling model that decides
when queued callbacks can be run once the stack is clear and the relevant scheduling rules are satisfied. They are
related but not the same thing.

6.6 Microtask queue vs macrotask/task queue

Promise reaction jobs and `queueMicrotask` callbacks are microtasks. Timers and many user events are tasks (often
informally called macrotasks). After a synchronous job finishes, the runtime processes microtasks at the appropriate
checkpoint before moving to another task. Exact host scheduling details can differ.

console.log("one");
setTimeout(() => console.log("timer task"), 0);
queueMicrotask(() => console.log("microtask"));
console.log("two");

// one
// two
// microtask
// timer task

6.7 Promise callbacks and execution contexts

console.log("A");
Promise.resolve("value").then(value => {
  console.log("B", value);
});
console.log("C");

Output: A, C, B. The callback passed to `then` is invoked later as a promise reaction job. When it runs, it has its own
function invocation/context and can access captured lexical bindings.

JavaScript Execution Context — Complete Master Guide

Page 12

6.8 async/await execution flow

async function work() {
  console.log("inside 1");
  const value = await Promise.resolve(10);
  console.log("inside 2", value);
}
work();
console.log("outside");

Typical output: inside 1, outside, inside 2 10. An async function begins running synchronously until it reaches an await
that suspends its continuation. The async function returns a Promise to its caller. The continuation resumes later through
promise-job scheduling.

`await` does not block the entire JavaScript thread. It suspends the async function's continuation, allowing other work to
proceed.

6.9 Generator functions and execution suspension

function* sequence() {
  console.log("start");
  yield 1;
  console.log("middle");
  yield 2;
  return 3;
}
const it = sequence(); // body has not run yet
console.log(it.next()); // logs start, then { value: 1, done: false }
console.log(it.next()); // logs middle, then { value: 2, done: false }
console.log(it.next()); // { value: 3, done: true }

Calling a generator function creates an iterator without immediately running the body. Each `next()` resumes it until the
next `yield`, return, or completion. Its execution can be suspended and later resumed.

6.10 Execution context vs execution stack

An execution context describes the state for a particular running code evaluation or function invocation. The execution
stack (call stack) is the ordered collection of active contexts/calls. A context is one frame-like unit; the stack is the
structure that orders them.

7. Internal JavaScript Concepts

7.1 ECMAScript specification's execution context model

ECMAScript is the language specification. It defines abstract algorithms and structures so that JavaScript behavior is
consistent across engines. An execution context is one of these abstract structures. Engines may optimize actual storage
and execution, so the specification model should not be mistaken for a literal diagram of V8's physical memory.

The specification model includes a running execution context, lexical and variable environments, a private environment,
and other state such as function-related metadata. The current context changes as code enters and exits function calls or
evaluates other code.

7.2 Environment Records

An Environment Record is an abstract specification mechanism for managing identifier bindings. A binding associates a
name with a value or storage location and rules for reading, writing, and initialization. Environment Records are not
generally exposed as normal JavaScript objects.

7.3 Declarative Environment Record

A declarative environment record stores bindings created by declarations such as `let`, `const`, class declarations, and
function parameters. It is used for lexical scopes where bindings are not simply properties of an ordinary object.

7.4 Object Environment Record

JavaScript Execution Context — Complete Master Guide

Page 13

An object environment record uses an object as the binding object for name lookup. The global environment includes an
object-related component. In classic browser scripts, some top-level `var` and function declarations become properties of
the global object, while top-level `let` and `const` do not.

var globalVar = 1;
let globalLet = 2;

// In a browser classic script:
// window.globalVar may be 1
// window.globalLet is not created as a window property

7.5 Function Environment Record

A function environment record is a declarative environment record with function-specific behavior. It supports parameters,
`this`, `super`-related behavior, and `new.target` where applicable. It helps explain why function invocations have their
own parameter bindings and receiver behavior.

7.6 Global Environment Record

The global environment record represents the global scope. It combines a declarative record for lexical declarations with
an object record associated with the global object. This explains why top-level `let` and `const` differ from classic-script
top-level `var` in their relationship to the global object.

7.7 Module Environment Record

An ES module has a module environment record for its top-level bindings. Modules are strict by default, have their own
top-level scope, support imports and exports, and do not create ordinary global-object properties for top-level
declarations.

// math.js
export const taxRate = 0.18;

// app.js
import { taxRate } from "./math.js";
console.log(taxRate);

7.8 Realm and Lexical Environment

A Realm is a specification concept that groups a global object, intrinsic objects (such as that realm's Array and Object
constructors), and related execution state. Separate browser frames can have separate realms. A lexical environment, by
contrast, represents scope bindings and the link to an outer environment. A realm is a broader execution world; a lexical
environment is a scope structure within that world.

7.9 Strict mode execution differences

A plain call to an ordinary function gives `this === undefined` in strict mode.

Assigning to an undeclared identifier throws instead of silently creating a global property.

Some legacy syntax and duplicate parameter patterns are restricted.

ES modules and class bodies are strict automatically.

Strict mode changes language semantics; it is not a separate JavaScript engine.

"use strict";

function showThis() {
  console.log(this);
}
showThis(); // undefined

8. Integrated code-tracing labs

Lab 1: hoisting + scope + call stack

var x = 1;

function outer() {

JavaScript Execution Context — Complete Master Guide

Page 14

(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
  var x = 2;
  function inner() {
    console.log(x);
  }
  inner();
}
outer();

Trace: Global context has x = 1. `outer` is pushed and creates its own x = 2. `inner` is pushed. It does not find x locally,
so lexical lookup reaches `outer` and finds 2. Output: 2.

Lab 2: closure + async callback

function scheduleMessage() {
  const message = "saved in closure";
  setTimeout(() => console.log(message), 0);
}
scheduleMessage();
console.log("synchronous");

Trace: `scheduleMessage` creates `message` and registers a callback. It returns. The synchronous log happens. Later
the timer callback runs and reads the retained `message` binding. Output: synchronous, then saved in closure.

Lab 3: this + arrow function

"use strict";
const account = {
  owner: "Asha",
  method() {
    const arrow = () => this.owner;
    return arrow();
  }
};
console.log(account.method()); // Asha

Trace: `account.method()` is a method call, so `this` inside `method` is account. The arrow captures that value. Calling
the arrow returns account.owner.

Lab 4: microtask and task ordering

console.log("start");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
queueMicrotask(() => console.log("queued microtask"));
console.log("end");

Typical output: start, end, promise, queued microtask, timer. Both promise reaction and `queueMicrotask` are
microtasks, processed in enqueue order in this example; the timer task runs later.

9. Interview questions with model answers

What is an execution context?

The specification model containing the state needed to evaluate code, including lexical/variable environments and
this-related state.

Does every function declaration create a function execution context?

No. A function context is created when the function is invoked, not merely when it is declared.

Are let and const hoisted?

Their bindings are created during scope setup, but remain uninitialized in the TDZ until declaration evaluation.

What is the difference between call stack and scope chain?

The call stack tracks active invocations and return order; the scope chain resolves identifiers through lexical
environments.

JavaScript Execution Context — Complete Master Guide

Page 15

Why does a closure work after the outer function returns?

The inner function retains access to its outer lexical environment, which remains reachable.

Is this determined by where a regular function is written?

Usually no. For ordinary functions it is generally determined by how the function is called. Arrow functions capture this
lexically.

Does await block JavaScript?

It suspends the async function's continuation; it does not block the whole JavaScript thread.

Is the event loop the call stack?

No. The stack executes current calls; the host event loop coordinates scheduling of queued work.

What is a Realm?

A specification-level execution world with its own global object and intrinsic objects.

Why are modules strict?

ECMAScript specifies module code to execute in strict mode automatically.

10. Practice set

Predict the output

console.log(a);
var a = 4;
console.log(a);

Answer: undefined, then 4.

Find the error

console.log(x);
let x = 5;

Answer: ReferenceError: x is in the TDZ.

Trace the scope chain

let n = 1;
function a() {
  let n = 2;
  function b() { console.log(n); }
  b();
}
a();

Answer: 2; b finds n in its outer lexical environment a.

Explain the closure

function f() {
  let x = 0;
  return () => ++x;
}
const g = f();
console.log(g(), g());

Answer: 1 2; both calls update the same retained x binding.

Predict task order

setTimeout(() => console.log("T"), 0);
Promise.resolve().then(() => console.log("P"));
console.log("S");

JavaScript Execution Context — Complete Master Guide

Page 16

Answer: S, P, T in typical browser/Node examples.

Compare this

const o = { x: 7, f() { return this.x; } };
const fn = o.f;
console.log(o.f());

Answer: 7; the method call receiver is o.

11. Four-day study plan (60 minutes per day)

Day

Study topics

Deliverable

1

2

3

4

Execution context fundamentals; GEC/FEC/eval; lifecycle; creation/execution; hoisting and TDZ

Explain a script's start-up and trace 8 declaration examples.

Call stack; recursion; stack traces; global/function/block/lexical scope; scope chain; shadowing

Draw stack snapshots and scope lookup paths for 8 examples.

Closures; IIFE; this binding; call/apply/bind; browser vs Node

Build a counter, private wallet, IIFE, and this-binding demos.

Async execution; event loop; tasks/microtasks; promises; async/await; generators; spec concepts

Trace 10 async snippets and explain Environment Records and Realms.

A 60-minute session

10 min — recall yesterday's ideas without notes.

15 min — read one concept and restate it in plain language.

25 min — trace code and draw the environments/stack.

10 min — answer one interview question aloud.

12. Mastery checklist

I can explain all three execution-context types and when they are established.

I can distinguish creation/setup from statement execution.

I can explain the roles of lexical environment, variable environment, and this binding.

I can predict var, let, const, function, function-expression, and arrow-function behavior.

I can explain TDZ, undefined, and unresolved identifiers accurately.

I can draw call-stack push/pop order and explain recursion and stack overflow.

I can trace lexical scope, outer references, shadowing, and illegal shadowing.

I can explain how closures preserve access to bindings and how IIFEs create private scope.

I can predict this for plain calls, methods, constructors, arrows, event handlers, and explicit binding.

I can explain asynchronous callbacks, event loop, microtasks, tasks, promises, await, and generators.

I can describe Environment Records, Realm, module scope, and strict mode at a useful level.

13. Glossary

Term

Binding

Meaning

A named association with a value or storage location.

Execution context

The abstract runtime state used to evaluate code.

Environment Record

Specification mechanism for managing identifier bindings.

Lexical environment

Scope structure plus a link to an outer environment.

JavaScript Execution Context — Complete Master Guide

Page 17

(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
(cid:127)
Term

Meaning

Variable environment

Environment associated with var declarations in a context.

TDZ

Call stack

Closure

IIFE

Microtask

Task

Realm

Time a lexical binding exists but is not initialized.

Last-in, first-out record of active calls.

A function retaining access to its creation-time lexical environment.

A function expression invoked immediately.

A queued job commonly used for promise reactions.

A unit of host-scheduled work such as a timer callback.

A specification-level global execution world and its intrinsics.

Final mental model: Context describes the state for executing code; the call stack tracks active invocations; lexical
environments determine where names are found; `this` follows call rules; closures preserve access to reachable bindings;
and the host event loop schedules asynchronous callbacks.

JavaScript Execution Context — Complete Master Guide

Page 18

