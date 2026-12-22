import type { JsSubtopic, JsTopic } from './types';

export const JS_FUNDAMENTALS_META = {
  title: 'JS Fundamentals',
  subtitle: 'JavaScript Execution Context — Complete Master Guide',
  sourceFile: 'src/data/javascript_execution_context_complete_master_guide.md',
  mentalModel:
    'An execution context is the runtime\'s bookkeeping model for executing code. The call stack tracks active contexts. Lexical environments help resolve variable names. The value of `this` follows separate binding rules. Asynchronous callbacks are scheduled by the host and run when the runtime gives them a turn.',
};

export const JS_TOPICS: JsTopic[] = [
  {
    id: 'js-overview',
    number: 0,
    title: 'How to Study & Mental Model',
    summary: 'Three-pass study approach and central mental model for execution contexts.',
    subtopics: [
      {
        id: 'js-0-1',
        code: '0.1',
        title: 'How to study this guide',
        paragraphs: [
          'Read each topic in three passes: (1) plain-language meaning, (2) technical rule, and (3) code trace. Before reading an answer, predict the output. Then draw which context is active and where each identifier is found.',
        ],
        bullets: [
          'For a beginner: Focus on the analogy and the step-by-step trace first.',
          'For a working developer: Pay attention to lexical environments, declaration instantiation, `this`, and async scheduling.',
          'For interviews: Practise explaining the reason for an output, not merely stating the output.',
        ],
        callout:
          'Coverage commitment: This guide follows all seven core sections of the syllabus, including IIFE, browser vs Node.js differences, stack traces, environment records, realms, and strict mode.',
      },
      {
        id: 'js-0-2',
        code: '0.2',
        title: 'The central mental model',
        paragraphs: [
          'An execution context is the runtime\'s bookkeeping model for executing code. The call stack tracks active contexts. Lexical environments help resolve variable names. The value of `this` follows separate binding rules. Asynchronous callbacks are scheduled by the host and run when the runtime gives them a turn.',
        ],
        callout:
          'Learn the mental model, trace the code, draw the environments, and explain the behavior in your own words.',
      },
    ],
  },
  {
    id: 'js-1-fundamentals',
    number: 1,
    title: '1. Execution Context Fundamentals',
    summary: 'GEC, FEC, eval context, lifecycle, creation vs execution phase, and structure.',
    subtopics: [
      {
        id: 'js-1-1',
        code: '1.1',
        title: 'What is an Execution Context?',
        paragraphs: [
          'A simple analogy: imagine a worker handling one task at a desk. The worker needs the task instructions, the notes and tools available for that task, a way to find information in a shared filing cabinet, and a record of who the task is being performed for. An execution context is the JavaScript model for the information needed while a piece of code runs.',
          'Technically, an execution context is a specification-defined structure that holds the state needed to evaluate code. It includes, among other things, the current lexical environment, variable environment, and relevant `this` binding.',
          'When `calculate(10)` is invoked, JavaScript needs to know the parameter `price`, local binding `total`, the outer binding `rate`, and the function\'s current `this` rules. The function call has its own execution context, while the global code has its global context.',
        ],
        codeBlock: {
          language: 'js',
          content: `const rate = 3;

function calculate(price) {
  const total = price * rate;
  return total;
}

calculate(10); // 30`,
        },
      },
      {
        id: 'js-1-2',
        code: '1.2',
        title: 'Why does JavaScript need an Execution Context?',
        bullets: [
          'To keep local variables and parameters separate between function calls.',
          'To know where to resume when a nested function returns.',
          'To resolve identifiers using lexical scope.',
          'To apply the correct `this` rules.',
          'To support predictable execution of nested and recursive functions.',
        ],
        paragraphs: [
          'Without this bookkeeping, two calls to the same function could overwrite each other\'s local state, and the runtime would not know which caller should resume after a nested call.',
        ],
      },
      {
        id: 'js-1-3',
        code: '1.3',
        title: 'Types of Execution Context',
        paragraphs: [
          'Global Execution Context (GEC): Established for top-level script or module evaluation. It provides the outermost environment for the code. Calling `show` creates another context above the global context on the call stack.',
          'Function Execution Context (FEC): Each function invocation gets a fresh function execution context. A function definition alone does not create a running function context; invoking the function does. Two invocations have distinct parameter and local bindings.',
          'Eval Execution Context: Direct use of `eval()` evaluates source text in a special way governed by strict-mode and lexical-scope rules. In non-strict direct eval, some declarations can affect the caller\'s variable environment; strict direct eval has more isolated declaration behavior. Indirect eval runs as global code. `eval` is generally best avoided because it complicates scope reasoning and can introduce security and optimization problems.',
        ],
        codeBlock: {
          label: 'Global Execution Context (GEC)',
          language: 'js',
          content: `const product = "Notebook";
var quantity = 2;

function show() {
  console.log(product, quantity);
}
show();`,
        },
        extraCodeBlocks: [
          {
            label: 'Function Execution Context (FEC)',
            language: 'js',
            content: `function greet(name) {
  const message = \`Hello \${name}\`;
  console.log(message);
}
greet("Mina");
greet("Arun");`,
          },
          {
            label: 'Eval Execution Context',
            language: 'js',
            content: `const x = 10;
eval("console.log(x)"); // direct eval can read surrounding lexical binding`,
          },
        ],
        callout:
          'Do not assume all eval forms behave identically. Direct versus indirect eval and strict versus non-strict mode matter.',
      },
      {
        id: 'js-1-4',
        code: '1.4',
        title: 'Execution Context lifecycle',
        paragraphs: [
          'A useful lifecycle model is: create or establish the context; set up its environments and bindings; execute code; suspend or resume where applicable; and eventually leave the active stack when evaluation completes. A closure can keep an environment reachable after the creating function\'s context is no longer active.',
        ],
        codeBlock: {
          label: 'Call stack lifecycle diagram',
          language: 'text',
          content: `Global context
    |
    +-- call outer()  -> outer context pushed
            |
            +-- call inner() -> inner context pushed
            |
            +-- inner returns -> inner popped
    |
    +-- outer returns -> outer popped
Global context remains`,
        },
      },
      {
        id: 'js-1-5',
        code: '1.5',
        title: 'Creation Phase vs Execution Phase',
        paragraphs: [
          'Creation/setup phase: the runtime establishes the context\'s environment, bindings, outer-environment relationship, and `this` behavior. Execution phase: statements are evaluated in order, assignments happen, and function calls occur.',
          'The `var` binding is initialized to `undefined` during declaration setup. The assignment of 7 happens later when execution reaches that statement. The two-phase explanation is a teaching model; the specification describes the precise declaration-instantiation algorithms.',
        ],
        codeBlock: {
          language: 'js',
          content: `console.log(score); // undefined
var score = 7;
console.log(score); // 7`,
        },
      },
      {
        id: 'js-1-6',
        code: '1.6',
        title: 'How JavaScript creates an execution context',
        bullets: [
          'The engine parses and validates the source (including syntax and early errors).',
          'When code is evaluated, the runtime establishes the appropriate execution context.',
          'It creates or selects the lexical and variable environments for that code.',
          'Declarations are instantiated according to their kind and scope.',
          'The context is made current while its code is evaluated.',
          'When a function call completes, control returns to its caller and the completed call is no longer active on the stack.',
        ],
      },
      {
        id: 'js-1-7',
        code: '1.7',
        title: 'Execution context structure',
        table: {
          headers: ['Part', 'Beginner meaning', 'Purpose'],
          rows: [
            [
              'Lexical Environment',
              'The current scope and its parent link',
              'Resolves identifiers and supports lexical scope',
            ],
            [
              'Variable Environment',
              'Environment associated with var declarations',
              'Tracks var-style bindings for the context',
            ],
            [
              'This Binding',
              'The current this value',
              'Provides this according to the call form and function kind',
            ],
          ],
        },
        paragraphs: [
          'These are abstract specification concepts, not three ordinary JavaScript objects that developers can directly inspect. In modern ECMAScript, an execution context has additional fields and details.',
        ],
      },
    ],
  },
  {
    id: 'js-2-hoisting',
    number: 2,
    title: '2. Memory Creation & Hoisting',
    summary: 'Declaration instantiation, TDZ, var/let/const, function and arrow hoisting.',
    subtopics: [
      {
        id: 'js-2-1',
        code: '2.1',
        title: 'Memory allocation during creation',
        paragraphs: [
          'Before normal statements execute, declarations are processed according to their rules. This is why some names are available before the declaration\'s visible line and others throw an error. Avoid the misleading picture that JavaScript simply moves every declaration to the top.',
          'Conceptually, the `var` binding is created and initialized to undefined, while the function declaration is initialized with the function. The later assignment to `a` happens during statement execution.',
        ],
        codeBlock: {
          language: 'js',
          content: `console.log(a); // undefined
var a = 12;

hello(); // works
function hello() {
  console.log("hello");
}`,
        },
      },
      {
        id: 'js-2-2',
        code: '2.2',
        title: 'Variable Environment and Lexical Environment',
        paragraphs: [
          'The lexical environment is the mechanism used for name resolution and block-level lexical bindings. The variable environment is the environment associated with `var` declarations for a context. In simple function examples they may appear similar; block declarations and nested scopes reveal why the distinction exists.',
          '`var c` belongs to the function\'s variable environment, so it is accessible after the block. `let b` belongs to the block\'s lexical environment and is not accessible outside it.',
        ],
        codeBlock: {
          language: 'js',
          content: `function demo() {
  var a = 1;
  if (true) {
    let b = 2;
    var c = 3;
  }
  console.log(a, c); // 1 3
  // console.log(b); // ReferenceError
}
demo();`,
        },
      },
      {
        id: 'js-2-3',
        code: '2.3',
        title: 'var hoisting',
        paragraphs: [
          'A `var` binding is initialized to undefined during setup. The assignment to 100 occurs when execution reaches it. `var` is function-scoped (or global-script scoped at top level), not block-scoped.',
        ],
        codeBlock: {
          language: 'js',
          content: `console.log(score); // undefined
var score = 100;
console.log(score); // 100`,
        },
      },
      {
        id: 'js-2-4',
        code: '2.4',
        title: 'let and const hoisting',
        paragraphs: [
          'The bindings are created when the block\'s environment is established, but they are uninitialized until execution reaches their declarations. This period is the Temporal Dead Zone. `const` must be initialized at declaration and its binding cannot be reassigned.',
        ],
        codeBlock: {
          language: 'js',
          content: `{
  // console.log(level); // ReferenceError: TDZ
  let level = 4;
  const limit = 8;
  console.log(level, limit);
}`,
        },
      },
      {
        id: 'js-2-5',
        code: '2.5',
        title: 'Temporal Dead Zone (TDZ)',
        paragraphs: [
          'TDZ is the interval from entering the scope until the lexical declaration is evaluated. Accessing the binding in this interval throws a ReferenceError. The binding is not absent; it exists but is uninitialized.',
        ],
        codeBlock: {
          language: 'js',
          content: `{
  // TDZ for item begins on entering this block
  // console.log(item); // ReferenceError
  let item = "ready";
  console.log(item); // ready
}`,
        },
      },
      {
        id: 'js-2-6',
        code: '2.6',
        title: 'Function declaration hoisting',
        paragraphs: [
          'A function declaration is initialized during declaration instantiation, so the function can normally be called before its textual position within the same scope.',
        ],
        codeBlock: {
          language: 'js',
          content: `run();

function run() {
  console.log("running");
}`,
        },
      },
      {
        id: 'js-2-7',
        code: '2.7',
        title: 'Function expression hoisting',
        paragraphs: [
          'The `var say` binding exists and initially contains undefined. The function expression is evaluated and assigned only when execution reaches the assignment. Calling undefined produces a TypeError.',
        ],
        codeBlock: {
          language: 'js',
          content: `say(); // TypeError: say is not a function

var say = function () {
  console.log("hello");
};`,
        },
      },
      {
        id: 'js-2-8',
        code: '2.8',
        title: 'Arrow function hoisting',
        paragraphs: [
          'An arrow function assigned to a variable follows the variable\'s declaration rules. It is not hoisted as an initialized function declaration. With `let` or `const`, an early access instead hits the TDZ and throws ReferenceError.',
        ],
        codeBlock: {
          language: 'js',
          content: `start(); // TypeError

var start = () => console.log("start");`,
        },
      },
      {
        id: 'js-2-9',
        code: '2.9',
        title: 'undefined vs not defined vs TDZ',
        table: {
          headers: ['Case', 'Meaning', 'Typical result'],
          rows: [
            ['Declared var, not assigned', 'Binding exists with value undefined', 'Reading returns undefined'],
            ['No accessible binding', 'Identifier cannot be resolved', 'ReferenceError: is not defined'],
            ['let/const before declaration', 'Binding exists but is uninitialized', 'ReferenceError due to TDZ'],
          ],
        },
      },
      {
        id: 'js-2-10',
        code: '2.10',
        title: 'Why let/const differ from var',
        bullets: [
          '`var` is function-scoped and initialized to undefined during setup.',
          '`let` and `const` are block-scoped and remain uninitialized during the TDZ.',
          '`let` can be reassigned; `const` cannot be reassigned.',
          'Lexical declarations help catch use-before-initialization errors and reduce accidental scope leakage.',
          'A const object can still be mutated: `const user = {}; user.name = "Asha"` is allowed. The binding is constant; the object itself is not automatically frozen.',
        ],
      },
    ],
  },
  {
    id: 'js-3-call-stack',
    number: 3,
    title: '3. Call Stack',
    summary: 'LIFO execution, push/pop traces, recursion, stack overflow, and stack traces.',
    subtopics: [
      {
        id: 'js-3-1',
        code: '3.1',
        title: 'What is the Call Stack?',
        paragraphs: [
          'The call stack is a last-in, first-out structure that tracks active function calls. Think of a stack of trays: the last tray placed on top is the first one taken off. A function that calls another function waits for that inner call to return.',
        ],
      },
      {
        id: 'js-3-2',
        code: '3.2',
        title: 'Push and pop',
        codeBlock: {
          language: 'js',
          content: `function alpha() {
  beta();
}
function beta() {
  gamma();
}
function gamma() {
  console.log("inside gamma");
}
alpha();`,
        },
        table: {
          headers: ['Event', 'Stack from bottom to top'],
          rows: [
            ['Program begins', 'Global'],
            ['alpha called', 'Global → alpha'],
            ['beta called', 'Global → alpha → beta'],
            ['gamma called', 'Global → alpha → beta → gamma'],
            ['gamma returns', 'Global → alpha → beta'],
            ['beta returns', 'Global → alpha'],
            ['alpha returns', 'Global'],
          ],
        },
      },
      {
        id: 'js-3-3',
        code: '3.3',
        title: 'Global context in the call stack',
        paragraphs: [
          'The global or script evaluation context is the base context while that code is running. Function calls are placed above it. When functions return, their active contexts are removed and the caller resumes.',
        ],
      },
      {
        id: 'js-3-4',
        code: '3.4',
        title: 'Function invocation and stack management',
        paragraphs: [
          'Calling a function creates an invocation with its own parameters and local bindings. The runtime records where execution should resume in the caller. Returning a value completes that invocation and hands the value back to the caller.',
        ],
        codeBlock: {
          language: 'js',
          content: `function add(a, b) {
  return a + b;
}
const result = add(2, 3); // caller resumes with 5`,
        },
      },
      {
        id: 'js-3-5',
        code: '3.5',
        title: 'Nested function execution',
        paragraphs: [
          'The child call is placed above parent on the stack. It can resolve `label` through its outer lexical environment. When child finishes, parent resumes at the next statement.',
        ],
        codeBlock: {
          language: 'js',
          content: `function parent() {
  const label = "P";
  function child() {
    console.log(label);
  }
  child();
  console.log("parent resumes");
}
parent();`,
        },
      },
      {
        id: 'js-3-6',
        code: '3.6',
        title: 'Recursion',
        paragraphs: [
          'Each recursive invocation has its own `n` parameter and active call. For `factorial(4)`, the calls descend through 4, 3, 2, 1; then return values unwind back through the stack.',
        ],
        codeBlock: {
          language: 'js',
          content: `function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(4)); // 24`,
        },
      },
      {
        id: 'js-3-7',
        code: '3.7',
        title: 'Stack overflow',
        paragraphs: [
          'If calls keep nesting without returning, the stack can exceed the implementation\'s limit. JavaScript engines commonly report a RangeError such as Maximum call stack size exceeded. Infinite recursion is a common cause.',
        ],
        codeBlock: {
          language: 'js',
          content: `function neverStops() {
  neverStops();
}
// neverStops(); // eventually overflows the call stack`,
        },
      },
      {
        id: 'js-3-8',
        code: '3.8',
        title: 'Stack trace debugging',
        paragraphs: [
          'A stack trace is a report of the call path associated with an error. It often shows the error location and the chain of function calls that led there. Read it from the failure site outward to understand who called the failing function.',
          'The trace helps identify `parseAge` as the failing function and `createProfile` as its caller. Source maps can map bundled/minified code back to authored source.',
        ],
        codeBlock: {
          language: 'js',
          content: `function parseAge(value) {
  return Number(value.trim());
}
function createProfile(input) {
  return parseAge(input.age);
}
createProfile({ age: null }); // TypeError`,
        },
      },
      {
        id: 'js-3-9',
        code: '3.9',
        title: 'Execution Context vs Call Stack',
        table: {
          headers: ['Execution Context', 'Call Stack'],
          rows: [
            ['Describes the state needed to execute code', 'Tracks active calls and their return order'],
            ['Contains environment and this-related state', 'Contains references to currently active execution contexts'],
            ['One context is current at a time in a given execution flow', 'Can contain multiple nested calls'],
          ],
        },
      },
    ],
  },
  {
    id: 'js-4-scope',
    number: 4,
    title: '4. Scope & Lexical Environment',
    summary: 'Global, function, block, lexical scope, scope chain, shadowing, and closures.',
    subtopics: [
      {
        id: 'js-4-1',
        code: '4.1',
        title: 'Global Scope',
        paragraphs: [
          'A binding declared at the top level of a script or module is in that code\'s top-level scope. The exact relationship with the global object differs between classic scripts, modules, and Node.js module systems.',
        ],
        codeBlock: {
          language: 'js',
          content: `const app = "Portal";
function launch() {
  console.log(app);
}
launch();`,
        },
      },
      {
        id: 'js-4-2',
        code: '4.2',
        title: 'Function Scope',
        paragraphs: [
          'A variable declared with `var`, `let`, or `const` inside a function is local to the function, although `let` and `const` can have even narrower block scope inside it.',
        ],
      },
      {
        id: 'js-4-3',
        code: '4.3',
        title: 'Block Scope',
        paragraphs: [
          'A block is commonly a pair of braces used by `if`, `for`, or a standalone block. `let` and `const` are limited to the block; `var` is not.',
        ],
        codeBlock: {
          language: 'js',
          content: `if (true) {
  let inside = "yes";
  const fixed = 10;
  var outside = "visible";
}
console.log(outside); // visible in same function/global var scope
// console.log(inside); // ReferenceError`,
        },
      },
      {
        id: 'js-4-4',
        code: '4.4',
        title: 'Lexical Scope',
        paragraphs: [
          'Lexical scope means a function\'s outer variable access is determined by where the function is defined in source code. It does not change just because the function is called from a different location.',
        ],
        codeBlock: {
          language: 'js',
          content: `const message = "global";
function makePrinter() {
  const message = "inside maker";
  return function printer() {
    console.log(message);
  };
}
const printer = makePrinter();
printer(); // inside maker`,
        },
      },
      {
        id: 'js-4-5',
        code: '4.5',
        title: 'Scope Chain and Outer Environment Reference',
        paragraphs: [
          'Each lexical environment has an outer-environment reference. If an identifier is not found in the current environment, lookup proceeds to its outer environment, then the next, until a binding is found or the chain ends.',
          'Lookup path for `country`: city environment → region environment → global environment. Lookup stops at the first matching binding.',
        ],
        codeBlock: {
          language: 'js',
          content: `const country = "India";
function region() {
  const state = "Maharashtra";
  function city() {
    const town = "Pune";
    console.log(town, state, country);
  }
  city();
}
region();`,
        },
      },
      {
        id: 'js-4-6',
        code: '4.6',
        title: 'Variable Resolution',
        bullets: [
          'Resolve the identifier in the current lexical environment.',
          'If absent, follow the outer-environment reference.',
          'Continue until a matching binding is found.',
          'If no binding exists, throw a ReferenceError when the unresolved identifier is evaluated (with special rules for typeof).',
        ],
        codeBlock: {
          language: 'js',
          content: `let amount = 10;
function bill() {
  let amount = 20;
  function print() {
    console.log(amount); // 20: nearest binding
  }
  print();
}
bill();`,
        },
      },
      {
        id: 'js-4-7',
        code: '4.7',
        title: 'Shadowing',
        paragraphs: [
          'Shadowing occurs when an inner scope declares a binding with the same name as an outer binding. The inner binding is selected inside its scope; the outer binding still exists.',
        ],
        codeBlock: {
          language: 'js',
          content: `const status = "global";
function check() {
  const status = "local";
  console.log(status); // local
}
check();
console.log(status); // global`,
        },
      },
      {
        id: 'js-4-8',
        code: '4.8',
        title: 'Variable Shadowing vs Illegal Shadowing',
        paragraphs: [
          'Shadowing is normally legal when the declarations belong to distinct nested scopes. Illegal shadowing refers to declaration combinations that conflict under the language\'s rules.',
          'A `var` declaration cannot cross a lexical declaration of the same name in a conflicting scope arrangement. Also, redeclaring `let` or `const` in the same scope is a syntax error. Exact legality depends on the scope nesting and declaration types.',
        ],
        codeBlock: {
          language: 'js',
          content: `let item = "outer";
{
  let item = "inner"; // legal shadowing
  console.log(item);
}

function example() {
  let value = 1;
  {
    // var value = 2; // SyntaxError: var would conflict with the lexical binding
  }
}`,
        },
      },
      {
        id: 'js-4-9',
        code: '4.9',
        title: 'Lexical Environment vs Variable Environment',
        paragraphs: [
          'A lexical environment is used to resolve names and represent nested lexical scopes. A variable environment is the environment associated with `var` declarations for an execution context. Both are abstract specification structures; developers generally reason about their observable behavior rather than inspect them directly.',
        ],
      },
      {
        id: 'js-4-10',
        code: '4.10',
        title: 'Closures and lexical environments',
        paragraphs: [
          'A closure is possible because a function retains access to the lexical environment in which it was created. The environment stays reachable while the function can still use it.',
          'The returned methods share the same `balance` binding. This is a practical example of private state.',
        ],
        codeBlock: {
          language: 'js',
          content: `function makeWallet() {
  let balance = 0;
  return {
    deposit(amount) { balance += amount; },
    getBalance() { return balance; }
  };
}
const wallet = makeWallet();
wallet.deposit(50);
console.log(wallet.getBalance()); // 50`,
        },
      },
    ],
  },
  {
    id: 'js-5-this',
    number: 5,
    title: '5. this Binding',
    summary: 'Global this, regular vs arrow functions, methods, constructors, call/apply/bind, events, strict mode, Node vs browser.',
    subtopics: [
      {
        id: 'js-5-1',
        code: '5.1',
        title: 'The main rule',
        paragraphs: [
          'For ordinary functions, `this` is generally determined by the call form. Ask: how was the function called? Arrow functions are the exception: they capture `this` from their surrounding lexical context.',
        ],
      },
      {
        id: 'js-5-2',
        code: '5.2',
        title: 'Global this',
        paragraphs: [
          'There is no single universal global `this` result. In a browser classic script, top-level `this` is generally `window`. In an ES module, top-level `this` is `undefined`. In Node.js CommonJS, top-level `this` is generally `module.exports`; in Node.js ES modules it is `undefined`.',
        ],
        table: {
          headers: ['Environment', 'Top-level this (typical)'],
          rows: [
            ['Browser classic script', 'window'],
            ['Browser ES module', 'undefined'],
            ['Node.js CommonJS module', 'module.exports'],
            ['Node.js ES module', 'undefined'],
          ],
        },
      },
      {
        id: 'js-5-3',
        code: '5.3',
        title: 'this inside regular functions',
        paragraphs: [
          'In strict mode, a plain call such as `show()` gives `this === undefined`. In non-strict ordinary functions, the language may substitute the global object. Modules are strict by default. A method call supplies its receiver as `this`.',
        ],
        codeBlock: {
          language: 'js',
          content: `function show() {
  console.log(this);
}
show();`,
        },
      },
      {
        id: 'js-5-4',
        code: '5.4',
        title: 'this inside arrow functions',
        paragraphs: [
          'The arrow function captures `this` from `regular`, whose method call receiver is `team`. The arrow does not create a new `this` binding. This is useful for callbacks nested inside methods.',
        ],
        codeBlock: {
          language: 'js',
          content: `const team = {
  name: "Platform",
  regular() {
    const arrow = () => console.log(this.name);
    arrow();
  }
};
team.regular(); // Platform`,
        },
      },
      {
        id: 'js-5-5',
        code: '5.5',
        title: 'this in object methods',
        paragraphs: [
          'The receiver to the left of the dot is the object used for `this` in this call. Extracting the method into a variable loses that call-site receiver.',
        ],
        codeBlock: {
          language: 'js',
          content: `const user = {
  name: "Ravi",
  print() { console.log(this.name); }
};
user.print(); // Ravi`,
        },
      },
      {
        id: 'js-5-6',
        code: '5.6',
        title: 'this in constructors',
        paragraphs: [
          'The `new` operator creates a new object, links it to the constructor\'s prototype, calls the constructor with the new object as `this`, and returns the new object unless the constructor explicitly returns another object.',
        ],
        codeBlock: {
          language: 'js',
          content: `function User(name) {
  this.name = name;
}
const u = new User("Asha");
console.log(u.name); // Asha`,
        },
      },
      {
        id: 'js-5-7',
        code: '5.7',
        title: 'Explicit binding: call, apply, bind',
        codeBlock: {
          language: 'js',
          content: `function describe(city, country) {
  console.log(\`\${this.name} — \${city}, \${country}\`);
}
const person = { name: "Mina" };

describe.call(person, "Pune", "India");
describe.apply(person, ["Pune", "India"]);

const later = describe.bind(person, "Pune");
later("India");`,
        },
        table: {
          headers: ['Method', 'Behavior'],
          rows: [
            ['call(thisArg, a, b)', 'Invokes now; arguments passed one by one'],
            ['apply(thisArg, [a, b])', 'Invokes now; arguments passed as an array-like list'],
            ['bind(thisArg, a)', 'Returns a new bound function; does not invoke now'],
          ],
        },
        paragraphs: [
          'Bound functions cannot have their `this` replaced by a later ordinary call or another bind in the usual way. Arrow functions ignore call/apply/bind attempts to set their own `this` because they have no own `this` binding.',
        ],
      },
      {
        id: 'js-5-8',
        code: '5.8',
        title: 'this in event handlers',
        paragraphs: [
          'In a browser, when a regular function is used as an event listener, `this` is commonly the element to which the listener is attached, matching `event.currentTarget`. Arrow listeners do not get this special receiver; they capture outer `this`. The event object also provides `event.target` (the original event target) and `event.currentTarget` (the element whose listener is running).',
        ],
        codeBlock: {
          language: 'js',
          content: `button.addEventListener("click", function (event) {
  console.log(this === event.currentTarget); // true
});

button.addEventListener("click", (event) => {
  // \`this\` is inherited from surrounding scope, not the button
});`,
        },
      },
      {
        id: 'js-5-9',
        code: '5.9',
        title: 'this in strict mode',
        paragraphs: [
          'Strict mode prevents the automatic substitution of the global object for `this` in a plain function call. Therefore, a plain call gives undefined. It also forbids certain error-prone legacy behaviors. Modules and class bodies are strict automatically.',
        ],
      },
      {
        id: 'js-5-10',
        code: '5.10',
        title: 'this in Node.js vs browser',
        paragraphs: [
          'Separate top-level `this` from function-call `this`. Browser event listeners have DOM-specific receiver behavior; Node.js has no browser DOM by default. Node CommonJS wraps modules in a function, which affects top-level `this`; ES modules follow module semantics and strict mode. Always identify the runtime, module type, and call form before predicting output.',
        ],
      },
    ],
  },
  {
    id: 'js-6-advanced',
    number: 6,
    title: '6. Advanced Execution Concepts',
    summary: 'Closures, IIFE, async contexts, event loop, microtasks vs macrotasks, promises, async/await, and generators.',
    subtopics: [
      {
        id: 'js-6-1',
        code: '6.1',
        title: 'Closures and persistent lexical environments',
        paragraphs: [
          'When an inner function escapes its outer function, the bindings it needs remain reachable. This is sometimes described as a persistent lexical environment. It does not mean every local variable is kept forever: unreachable objects and environments can be garbage-collected.',
        ],
        codeBlock: {
          language: 'js',
          content: `function makeMultiplier(factor) {
  return number => number * factor;
}
const double = makeMultiplier(2);
console.log(double(8)); // 16`,
        },
      },
      {
        id: 'js-6-2',
        code: '6.2',
        title: 'Function execution context with closures',
        paragraphs: [
          'Calling a closure still creates a new function execution context for that invocation. The new context has its own parameters and locals, while its lexical environment chain includes the retained outer environment.',
          'On `add5(3)`, the active context has `y = 3`. It looks outward to the retained environment and finds `x = 5`.',
        ],
        codeBlock: {
          language: 'js',
          content: `function createAdder(x) {
  return function add(y) {
    return x + y;
  };
}
const add5 = createAdder(5);
console.log(add5(3)); // 8`,
        },
      },
      {
        id: 'js-6-3',
        code: '6.3',
        title: 'Immediately Invoked Function Expression (IIFE)',
        paragraphs: [
          'An IIFE is a function expression that is created and invoked immediately. Historically, it was commonly used to create a private scope before `let`, `const`, and modules were widely available. It remains useful in some patterns, but modern code often uses block scope or modules instead.',
          'The parentheses make the function parse as an expression, and the final `()` invokes it. Arrow-function IIFEs are also possible.',
        ],
        codeBlock: {
          label: 'Classic IIFE',
          language: 'js',
          content: `(function () {
  const secret = "private";
  console.log("runs immediately");
})();

// console.log(secret); // ReferenceError`,
        },
        extraCodeBlocks: [
          {
            label: 'Arrow-function IIFE',
            language: 'js',
            content: `(() => {
  const temporary = 42;
  console.log(temporary);
})();`,
          },
        ],
      },
      {
        id: 'js-6-4',
        code: '6.4',
        title: 'Execution context in asynchronous code',
        paragraphs: [
          'Starting asynchronous work does not usually keep the initiating function\'s execution context sitting on the call stack until the work finishes. The function can return. Later, when the host schedules the callback, the callback runs as a new function invocation with its own context. A closure can preserve access to variables from the earlier function.',
          'The outer function returns; the caller continues. Later the timer callback runs and can still read `requestId` because it closes over that binding.',
        ],
        codeBlock: {
          language: 'js',
          content: `function requestData() {
  const requestId = "R-17";
  setTimeout(() => {
    console.log("completed", requestId);
  }, 0);
}
requestData();
console.log("caller continues");`,
        },
      },
      {
        id: 'js-6-5',
        code: '6.5',
        title: 'Event loop vs call stack',
        paragraphs: [
          'The call stack is where JavaScript function calls execute. The event loop is part of the host scheduling model that decides when queued callbacks can be run once the stack is clear and the relevant scheduling rules are satisfied. They are related but not the same thing.',
        ],
      },
      {
        id: 'js-6-6',
        code: '6.6',
        title: 'Microtask queue vs macrotask/task queue',
        paragraphs: [
          'Promise reaction jobs and `queueMicrotask` callbacks are microtasks. Timers and many user events are tasks (often informally called macrotasks). After a synchronous job finishes, the runtime processes microtasks at the appropriate checkpoint before moving to another task. Exact host scheduling details can differ.',
        ],
        codeBlock: {
          language: 'js',
          content: `console.log("one");
setTimeout(() => console.log("timer task"), 0);
queueMicrotask(() => console.log("microtask"));
console.log("two");`,
        },
        answer: 'one\ntwo\nmicrotask\ntimer task',
      },
      {
        id: 'js-6-7',
        code: '6.7',
        title: 'Promise callbacks and execution contexts',
        paragraphs: [
          'The callback passed to `then` is invoked later as a promise reaction job. When it runs, it has its own function invocation/context and can access captured lexical bindings.',
        ],
        codeBlock: {
          language: 'js',
          content: `console.log("A");
Promise.resolve("value").then(value => {
  console.log("B", value);
});
console.log("C");`,
        },
        answer: 'A, C, B',
      },
      {
        id: 'js-6-8',
        code: '6.8',
        title: 'async/await execution flow',
        paragraphs: [
          'An async function begins running synchronously until it reaches an await that suspends its continuation. The async function returns a Promise to its caller. The continuation resumes later through promise-job scheduling.',
        ],
        codeBlock: {
          language: 'js',
          content: `async function work() {
  console.log("inside 1");
  const value = await Promise.resolve(10);
  console.log("inside 2", value);
}
work();
console.log("outside");`,
        },
        answer: 'inside 1, outside, inside 2 10',
        callout:
          '`await` does not block the entire JavaScript thread. It suspends the async function\'s continuation, allowing other work to proceed.',
      },
      {
        id: 'js-6-9',
        code: '6.9',
        title: 'Generator functions and execution suspension',
        paragraphs: [
          'Calling a generator function creates an iterator without immediately running the body. Each `next()` resumes it until the next `yield`, return, or completion. Its execution can be suspended and later resumed.',
        ],
        codeBlock: {
          language: 'js',
          content: `function* sequence() {
  console.log("start");
  yield 1;
  console.log("middle");
  yield 2;
  return 3;
}
const it = sequence(); // body has not run yet
console.log(it.next()); // logs start, then { value: 1, done: false }
console.log(it.next()); // logs middle, then { value: 2, done: false }
console.log(it.next()); // { value: 3, done: true }`,
        },
      },
      {
        id: 'js-6-10',
        code: '6.10',
        title: 'Execution context vs execution stack',
        paragraphs: [
          'An execution context describes the state for a particular running code evaluation or function invocation. The execution stack (call stack) is the ordered collection of active contexts/calls. A context is one frame-like unit; the stack is the structure that orders them.',
        ],
      },
    ],
  },
  {
    id: 'js-7-internals',
    number: 7,
    title: '7. Internal JavaScript Concepts',
    summary: 'ECMAScript spec model, Environment Records, Realms, modules, and strict mode.',
    subtopics: [
      {
        id: 'js-7-1',
        code: '7.1',
        title: 'ECMAScript specification\'s execution context model',
        paragraphs: [
          'ECMAScript is the language specification. It defines abstract algorithms and structures so that JavaScript behavior is consistent across engines. An execution context is one of these abstract structures. Engines may optimize actual storage and execution, so the specification model should not be mistaken for a literal diagram of V8\'s physical memory.',
          'The specification model includes a running execution context, lexical and variable environments, a private environment, and other state such as function-related metadata. The current context changes as code enters and exits function calls or evaluates other code.',
        ],
      },
      {
        id: 'js-7-2',
        code: '7.2',
        title: 'Environment Records',
        paragraphs: [
          'An Environment Record is an abstract specification mechanism for managing identifier bindings. A binding associates a name with a value or storage location and rules for reading, writing, and initialization. Environment Records are not generally exposed as normal JavaScript objects.',
        ],
      },
      {
        id: 'js-7-3',
        code: '7.3',
        title: 'Declarative Environment Record',
        paragraphs: [
          'A declarative environment record stores bindings created by declarations such as `let`, `const`, class declarations, and function parameters. It is used for lexical scopes where bindings are not simply properties of an ordinary object.',
        ],
      },
      {
        id: 'js-7-4',
        code: '7.4',
        title: 'Object Environment Record',
        paragraphs: [
          'An object environment record uses an object as the binding object for name lookup. The global environment includes an object-related component. In classic browser scripts, some top-level `var` and function declarations become properties of the global object, while top-level `let` and `const` do not.',
        ],
        codeBlock: {
          language: 'js',
          content: `var globalVar = 1;
let globalLet = 2;

// In a browser classic script:
// window.globalVar may be 1
// window.globalLet is not created as a window property`,
        },
      },
      {
        id: 'js-7-5',
        code: '7.5',
        title: 'Function Environment Record',
        paragraphs: [
          'A function environment record is a declarative environment record with function-specific behavior. It supports parameters, `this`, `super`-related behavior, and `new.target` where applicable. It helps explain why function invocations have their own parameter bindings and receiver behavior.',
        ],
      },
      {
        id: 'js-7-6',
        code: '7.6',
        title: 'Global Environment Record',
        paragraphs: [
          'The global environment record represents the global scope. It combines a declarative record for lexical declarations with an object record associated with the global object. This explains why top-level `let` and `const` differ from classic-script top-level `var` in their relationship to the global object.',
        ],
      },
      {
        id: 'js-7-7',
        code: '7.7',
        title: 'Module Environment Record',
        paragraphs: [
          'An ES module has a module environment record for its top-level bindings. Modules are strict by default, have their own top-level scope, support imports and exports, and do not create ordinary global-object properties for top-level declarations.',
        ],
        codeBlock: {
          language: 'js',
          content: `// math.js
export const taxRate = 0.18;

// app.js
import { taxRate } from "./math.js";
console.log(taxRate);`,
        },
      },
      {
        id: 'js-7-8',
        code: '7.8',
        title: 'Realm and Lexical Environment',
        paragraphs: [
          'A Realm is a specification concept that groups a global object, intrinsic objects (such as that realm\'s Array and Object constructors), and related execution state. Separate browser frames can have separate realms. A lexical environment, by contrast, represents scope bindings and the link to an outer environment. A realm is a broader execution world; a lexical environment is a scope structure within that world.',
        ],
      },
      {
        id: 'js-7-9',
        code: '7.9',
        title: 'Strict mode execution differences',
        bullets: [
          'A plain call to an ordinary function gives `this === undefined` in strict mode.',
          'Assigning to an undeclared identifier throws instead of silently creating a global property.',
          'Some legacy syntax and duplicate parameter patterns are restricted.',
          'ES modules and class bodies are strict automatically.',
          'Strict mode changes language semantics; it is not a separate JavaScript engine.',
        ],
        codeBlock: {
          language: 'js',
          content: `"use strict";

function showThis() {
  console.log(this);
}
showThis(); // undefined`,
        },
      },
    ],
  },
  {
    id: 'js-8-labs',
    number: 8,
    title: '8. Integrated Code-Tracing Labs',
    summary: '4 combined trace walkthroughs covering hoisting, closures, this, and event loop.',
    subtopics: [
      {
        id: 'js-8-1',
        code: 'Lab 1',
        title: 'Hoisting + scope + call stack',
        codeBlock: {
          language: 'js',
          content: `var x = 1;

function outer() {
  var x = 2;
  function inner() {
    console.log(x);
  }
  inner();
}
outer();`,
        },
        answer:
          'Global context has x = 1. `outer` is pushed and creates its own x = 2. `inner` is pushed. It does not find x locally, so lexical lookup reaches `outer` and finds 2. Output: 2.',
      },
      {
        id: 'js-8-2',
        code: 'Lab 2',
        title: 'Closure + async callback',
        codeBlock: {
          language: 'js',
          content: `function scheduleMessage() {
  const message = "saved in closure";
  setTimeout(() => console.log(message), 0);
}
scheduleMessage();
console.log("synchronous");`,
        },
        answer:
          '`scheduleMessage` creates `message` and registers a callback. It returns. The synchronous log happens. Later the timer callback runs and reads the retained `message` binding. Output: synchronous, then saved in closure.',
      },
      {
        id: 'js-8-3',
        code: 'Lab 3',
        title: 'this + arrow function',
        codeBlock: {
          language: 'js',
          content: `"use strict";
const account = {
  owner: "Asha",
  method() {
    const arrow = () => this.owner;
    return arrow();
  }
};
console.log(account.method()); // Asha`,
        },
        answer:
          '`account.method()` is a method call, so `this` inside `method` is `account`. The arrow captures that value. Calling the arrow returns `account.owner` ("Asha").',
      },
      {
        id: 'js-8-4',
        code: 'Lab 4',
        title: 'Microtask and task ordering',
        codeBlock: {
          language: 'js',
          content: `console.log("start");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
queueMicrotask(() => console.log("queued microtask"));
console.log("end");`,
        },
        answer:
          'Typical output: start, end, promise, queued microtask, timer. Both promise reaction and `queueMicrotask` are microtasks, processed in enqueue order in this example; the timer task runs later.',
      },
    ],
  },
  {
    id: 'js-9-interviews',
    number: 9,
    title: '9. Interview Questions & Model Answers',
    summary: '10 core execution-context interview questions with concise model answers.',
    subtopics: [
      {
        id: 'js-9-1',
        code: 'Q1',
        title: 'What is an execution context?',
        answer:
          'The specification model containing the state needed to evaluate code, including lexical/variable environments and this-related state.',
      },
      {
        id: 'js-9-2',
        code: 'Q2',
        title: 'Does every function declaration create a function execution context?',
        answer:
          'No. A function context is created when the function is invoked, not merely when it is declared.',
      },
      {
        id: 'js-9-3',
        code: 'Q3',
        title: 'Are let and const hoisted?',
        answer:
          'Their bindings are created during scope setup, but remain uninitialized in the TDZ until declaration evaluation.',
      },
      {
        id: 'js-9-4',
        code: 'Q4',
        title: 'What is the difference between call stack and scope chain?',
        answer:
          'The call stack tracks active invocations and return order; the scope chain resolves identifiers through lexical environments.',
      },
      {
        id: 'js-9-5',
        code: 'Q5',
        title: 'Why does a closure work after the outer function returns?',
        answer:
          'The inner function retains access to its outer lexical environment, which remains reachable.',
      },
      {
        id: 'js-9-6',
        code: 'Q6',
        title: 'Is this determined by where a regular function is written?',
        answer:
          'Usually no. For ordinary functions it is generally determined by how the function is called. Arrow functions capture this lexically.',
      },
      {
        id: 'js-9-7',
        code: 'Q7',
        title: 'Does await block JavaScript?',
        answer:
          'It suspends the async function\'s continuation; it does not block the whole JavaScript thread.',
      },
      {
        id: 'js-9-8',
        code: 'Q8',
        title: 'Is the event loop the call stack?',
        answer:
          'No. The stack executes current calls; the host event loop coordinates scheduling of queued work.',
      },
      {
        id: 'js-9-9',
        code: 'Q9',
        title: 'What is a Realm?',
        answer:
          'A specification-level execution world with its own global object and intrinsic objects.',
      },
      {
        id: 'js-9-10',
        code: 'Q10',
        title: 'Why are modules strict?',
        answer:
          'ECMAScript specifies module code to execute in strict mode automatically.',
      },
    ],
  },
  {
    id: 'js-10-practice',
    number: 10,
    title: '10. Practice Set',
    summary: '6 hands-on prediction and trace drills with answers.',
    subtopics: [
      {
        id: 'js-10-1',
        code: 'P1',
        title: 'Predict the output (var hoisting)',
        codeBlock: {
          language: 'js',
          content: `console.log(a);
var a = 4;
console.log(a);`,
        },
        answer: 'undefined, then 4.',
      },
      {
        id: 'js-10-2',
        code: 'P2',
        title: 'Find the error (TDZ)',
        codeBlock: {
          language: 'js',
          content: `console.log(x);
let x = 5;`,
        },
        answer: 'ReferenceError: x is in the TDZ.',
      },
      {
        id: 'js-10-3',
        code: 'P3',
        title: 'Trace the scope chain',
        codeBlock: {
          language: 'js',
          content: `let n = 1;
function a() {
  let n = 2;
  function b() { console.log(n); }
  b();
}
a();`,
        },
        answer: '2; b finds n in its outer lexical environment a.',
      },
      {
        id: 'js-10-4',
        code: 'P4',
        title: 'Explain the closure',
        codeBlock: {
          language: 'js',
          content: `function f() {
  let x = 0;
  return () => ++x;
}
const g = f();
console.log(g(), g());`,
        },
        answer: '1 2; both calls update the same retained x binding.',
      },
      {
        id: 'js-10-5',
        code: 'P5',
        title: 'Predict task order',
        codeBlock: {
          language: 'js',
          content: `setTimeout(() => console.log("T"), 0);
Promise.resolve().then(() => console.log("P"));
console.log("S");`,
        },
        answer: 'S, P, T in typical browser/Node examples.',
      },
      {
        id: 'js-10-6',
        code: 'P6',
        title: 'Compare this',
        codeBlock: {
          language: 'js',
          content: `const o = { x: 7, f() { return this.x; } };
const fn = o.f;
console.log(o.f());`,
        },
        answer: '7; the method call receiver is o.',
      },
    ],
  },
  {
    id: 'js-11-study-plan',
    number: 11,
    title: '11. Four-Day Study Plan',
    summary: '60 minutes per day roadmap and session structure.',
    subtopics: [
      {
        id: 'js-11-1',
        code: '11.1',
        title: '4-day study schedule',
        table: {
          headers: ['Day', 'Study topics', 'Deliverable'],
          rows: [
            [
              '1',
              'Execution context fundamentals; GEC/FEC/eval; lifecycle; creation/execution; hoisting and TDZ',
              'Explain a script\'s start-up and trace 8 declaration examples.',
            ],
            [
              '2',
              'Call stack; recursion; stack traces; global/function/block/lexical scope; scope chain; shadowing',
              'Draw stack snapshots and scope lookup paths for 8 examples.',
            ],
            [
              '3',
              'Closures; IIFE; this binding; call/apply/bind; browser vs Node',
              'Build a counter, private wallet, IIFE, and this-binding demos.',
            ],
            [
              '4',
              'Async execution; event loop; tasks/microtasks; promises; async/await; generators; spec concepts',
              'Trace 10 async snippets and explain Environment Records and Realms.',
            ],
          ],
        },
      },
      {
        id: 'js-11-2',
        code: '11.2',
        title: 'A 60-minute session',
        bullets: [
          '10 min — recall yesterday\'s ideas without notes.',
          '15 min — read one concept and restate it in plain language.',
          '25 min — trace code and draw the environments/stack.',
          '10 min — answer one interview question aloud.',
        ],
      },
    ],
  },
  {
    id: 'js-12-checklist',
    number: 12,
    title: '12. Mastery Checklist',
    summary: 'Track your mastery across all 11 core competencies.',
    subtopics: [
      {
        id: 'js-12-1',
        code: '12.1',
        title: 'Competency checklist',
        checklist: [
          'I can explain all three execution-context types and when they are established.',
          'I can distinguish creation/setup from statement execution.',
          'I can explain the roles of lexical environment, variable environment, and this binding.',
          'I can predict var, let, const, function, function-expression, and arrow-function behavior.',
          'I can explain TDZ, undefined, and unresolved identifiers accurately.',
          'I can draw call-stack push/pop order and explain recursion and stack overflow.',
          'I can trace lexical scope, outer references, shadowing, and illegal shadowing.',
          'I can explain how closures preserve access to bindings and how IIFEs create private scope.',
          'I can predict this for plain calls, methods, constructors, arrows, event handlers, and explicit binding.',
          'I can explain asynchronous callbacks, event loop, microtasks, tasks, promises, await, and generators.',
          'I can describe Environment Records, Realm, module scope, and strict mode at a useful level.',
        ],
      },
    ],
  },
  {
    id: 'js-13-glossary',
    number: 13,
    title: '13. Glossary',
    summary: 'Quick-reference definitions for 12 key terms.',
    subtopics: [
      {
        id: 'js-13-1',
        code: '13.1',
        title: 'Key terms & definitions',
        table: {
          headers: ['Term', 'Meaning'],
          rows: [
            ['Binding', 'A named association with a value or storage location.'],
            ['Execution context', 'The abstract runtime state used to evaluate code.'],
            ['Environment Record', 'Specification mechanism for managing identifier bindings.'],
            ['Lexical environment', 'Scope structure plus a link to an outer environment.'],
            ['Variable environment', 'Environment associated with var declarations in a context.'],
            ['TDZ', 'Time a lexical binding exists but is not initialized.'],
            ['Call stack', 'Last-in, first-out record of active calls.'],
            ['Closure', 'A function retaining access to its creation-time lexical environment.'],
            ['IIFE', 'A function expression invoked immediately.'],
            ['Microtask', 'A queued job commonly used for promise reactions.'],
            ['Task', 'A unit of host-scheduled work such as a timer callback.'],
            ['Realm', 'A specification-level global execution world and its intrinsics.'],
          ],
        },
        callout:
          'Final mental model: Context describes the state for executing code; the call stack tracks active invocations; lexical environments determine where names are found; `this` follows call rules; closures preserve access to reachable bindings; and the host event loop schedules asynchronous callbacks.',
      },
    ],
  },
];

export const ALL_JS_SUBTOPICS: { topic: JsTopic; subtopic: JsSubtopic }[] = JS_TOPICS.flatMap(
  (topic) => topic.subtopics.map((subtopic) => ({ topic, subtopic }))
);
