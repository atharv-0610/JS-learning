<div align="center">

# ⚡ JavaScript Learning Hub (`JS-learning`)

**A structured, hands-on journey from JavaScript fundamentals to DOM projects, asynchronous programming, OOP, and closures — complete with runnable examples and beginner-friendly notes.**

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![HTML5](https://img.shields.io/badge/DOM_%26_Events-HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Dev Container](https://img.shields.io/badge/Dev_Container-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

[Curriculum](#-learning-curriculum) • [Mini-Projects](#-hands-on-dom-mini-projects) • [Getting Started](#-getting-started) • [Module Details](#-detailed-module-breakdown) • [Repo Structure](#-repository-structure)

</div>

---

## 📖 About This Repository

**JS-learning** is a step-by-step JavaScript learning repository designed to take you from absolute basics to core advanced concepts through focused, heavily commented examples and interactive browser exercises.

Whether you are writing your first `console.log`, mastering array methods like `map`/`filter`/`reduce`, building interactive DOM apps, or demystifying prototypes, `this`, `async/await`, and closures — every folder is organized sequentially so you can learn by reading, running, and modifying real code.

### ✨ Highlights
- **Progressive 11-Module Path:** Topics build naturally from variables and data types up to OOP and closures.
- **Runnable Examples:** Pure JavaScript modules run directly in **Node.js**, while DOM, Events, API, and Closure lessons run in the **browser**.
- **Interactive Project Workbook:** Includes 4 DOM mini-projects with `starter/`, `solution/`, a written Q&A guide, and a self-contained interactive browser workbook (`index.html`).
- **Beginner-Friendly Annotations:** Files include plain-English explanations, gotchas, and step-by-step mental models (e.g., Stack vs. Heap, `new` keyword internals, closure "memory backpack").
- **Ready-to-Code Dev Container:** Preconfigured `.devcontainer` setup with Node.js 18 and VS Code extensions.

---

## 🗺️ Learning Curriculum

| # | Module | Core Concepts Covered | Environment |
| :-: | :--- | :--- | :---: |
| `01` | [**Basics**](./01_basic) | Variables (`let`, `const`, `var`), Data Types, Type Conversion, Comparisons, Strings, Numbers & `Math`, `Date` & Time, Stack vs. Heap | Node.js |
| `02` | [**Arrays & Objects**](./02_basics) | Array methods (`slice` vs. `splice`, `flat`, `from`, `of`), Spread operator, Object literals, `Symbol` keys, `Object.freeze`, Destructuring, JSON | Node.js |
| `03` | [**Functions & Scopes**](./03_basic) | Parameters & defaults, Rest operator (`...`), Lexical & block scope, Hoisting, `this` context, Arrow functions | Node.js |
| `04` | [**Control Flow**](./04_controls_flow) | `if` / `else if` / `else`, Logical operators (`&&`, `\|\|`), `switch` cases, Truthy & Falsy values, Nullish Coalescing (`??`), Ternary (`? :`) | Node.js |
| `05` | [**Iterations & Array HOFs**](./05_iterations) | `for`, `while`, `do...while`, `break`/`continue`, `for...of` (`Map`), `for...in`, `forEach`, `filter`, `map` chaining, `reduce` | Node.js |
| `06` | [**DOM Manipulation**](./06_Dom) | Selecting elements, `innerText` vs. `textContent` vs. `innerHTML`, Parent/Child/Sibling traversal, Creating, editing & removing nodes | Browser |
| `07` | [**DOM Mini-Projects**](./07_projects/Video_35_Four_Project_Files) | 4 guided projects (Color Switcher, BMI Calculator, Digital Clock, Guess the Number) with starter templates, solutions & interactive workbook | Browser |
| `08` | [**Browser Events & Timers**](./08_events) | Event listeners, Event object, Propagation (`stopPropagation`, `preventDefault`), Event delegation, `setTimeout`/`clearTimeout`, `setInterval`/`clearInterval` | Browser |
| `09` | [**Async JS & APIs**](./09_advance_one) | `XMLHttpRequest` & `readyState` lifecycle, `Promise` creation & chaining (`.then`/`.catch`/`.finally`), `async`/`await`, `try`/`catch`, `fetch()` | Node.js & Browser |
| `10` | [**Classes & OOP**](./10_classes_and_oop) | Object literals, Constructor functions, `new` & `this`, Prototypes & inheritance, `.call` & `.bind`, ES6 `class`, `extends`/`super`, `static`, Getters/Setters, Property Descriptors | Node.js & Browser |
| `11` | [**Lexical Scope & Closures**](./11_closure) | Lexical scoping boundaries, Closure memory retention, Practical reusable DOM click-handler factory | Browser |

---

## 🛠️ Hands-On DOM Mini-Projects

Inside [`07_projects/Video_35_Four_Project_Files/`](./07_projects/Video_35_Four_Project_Files), you'll find a complete practice suite featuring:

- **Interactive Browser Workbook:** Open [`index.html`](./07_projects/Video_35_Four_Project_Files/index.html) to edit JavaScript directly in the page, click **Run my code** inside a sandboxed preview, inspect hints, and compare with worked solutions.
- **Written Guide:** [`Questions_and_Solutions.md`](./07_projects/Video_35_Four_Project_Files/Questions_and_Solutions.md) documents requirements, explanations, and test cases for every project.
- **Starter & Solution Folders:** Practice in `starter/script.js` and verify against `solution/script.js`:

| Project | What You Build | Key DOM & JS Skills | Links |
| :--- | :--- | :--- | :--- |
| **1. Color Switcher** | Clickable swatches that dynamically change page background color | `querySelectorAll`, `forEach`, `addEventListener`, inline styles | [Starter](./07_projects/Video_35_Four_Project_Files/01-color-switcher/starter) · [Solution](./07_projects/Video_35_Four_Project_Files/01-color-switcher/solution) |
| **2. BMI Calculator** | Form calculating BMI from height (cm) and weight (kg) | `submit` event, `preventDefault()`, numeric validation, `toFixed(2)` | [Starter](./07_projects/Video_35_Four_Project_Files/02-bmi-calculator/starter) · [Solution](./07_projects/Video_35_Four_Project_Files/02-bmi-calculator/solution) |
| **3. Digital Clock** | Live local clock that updates automatically every second | `new Date()`, `toLocaleTimeString()`, `setInterval` | [Starter](./07_projects/Video_35_Four_Project_Files/03-digital-clock/starter) · [Solution](./07_projects/Video_35_Four_Project_Files/03-digital-clock/solution) |
| **4. Guess the Number** | 10-attempt guessing game (1–100) with hints & reset state | `Math.random`, state arrays, input validation, game loop & DOM reset | [Starter](./07_projects/Video_35_Four_Project_Files/04-guess-the-number/starter) · [Solution](./07_projects/Video_35_Four_Project_Files/04-guess-the-number/solution) |

---

## 📚 Detailed Module Breakdown

<details>
<summary><strong>01_basic — Variables, Data Types, Conversions, Strings, Numbers & Dates</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`01_Variables.js`](./01_basic/01_Variables.js) | `const`, `let`, `var` scoping pitfalls, `console.table()` |
| [`02_dataTypes.js`](./01_basic/02_dataTypes.js) | `"use strict"`, primitives (`number`, `bigint`, `string`, `boolean`, `null`, `undefined`, `symbol`), `typeof` quirks |
| [`03_ConversionOperations.js`](./01_basic/03_ConversionOperations.js) | `Number()`, `Boolean()`, `String()`, `NaN` behavior, string/number coercion, prefix `++` |
| [`04_comparison.js`](./01_basic/04_comparison.js) | Relational vs. equality coercion (`null >= 0` vs. `null == 0`), `undefined` checks, `===` |
| [`05-Strings.js`](./01_basic/05-Strings.js) | String object & methods (`charAt`, `indexOf`, `substring`, `slice`, `trim`, `replace`, `split`) |
| [`06_Numbers_and_Math.js`](./01_basic/06_Numbers_and_Math.js) | `toFixed`, `toPrecision`, `toLocaleString('en-IN')`, `Math` helpers, random integer range formula |
| [`07_dates_and_Time.js`](./01_basic/07_dates_and_Time.js) | `Date` instantiation, zero-indexed months, `Date.now()` timestamps, `toLocaleString` formatting |
| [`datatypes-summary.js`](./01_basic/datatypes-summary.js) | 7 Primitive vs. Non-Primitive types (`Array`, `Object`, `Function`), Stack vs. Heap memory |
| [`test.js`](./01_basic/test.js) | Initial Node.js verification script |

</details>

<details>
<summary><strong>02_basics — Arrays & Objects</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`01_arrays.js`](./02_basics/01_arrays.js) | Array basics, `push`/`pop`, `unshift`/`shift`, `includes`, `indexOf`, `join`, `slice` vs. `splice` |
| [`02_Arrays_2.js`](./02_basics/02_Arrays_2.js) | `concat`, spread `[...a, ...b]`, `flat(Infinity)`, `Array.isArray`, `Array.from`, `Array.of` |
| [`03_objects.js`](./02_basics/03_objects.js) | Object literals, using `Symbol` as object keys, `Object.freeze()`, methods & `this` |
| [`04_objects_2.js`](./02_basics/04_objects_2.js) | Nested objects, `Object.assign` vs. spread, `keys`/`values`/`entries`, `hasOwnProperty`, destructuring, JSON overview |

</details>

<details>
<summary><strong>03_basic — Functions, Scopes & Arrow Functions</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`01_functions.js`](./03_basic/01_functions.js) | Function parameters & returns, default params, rest operator `...`, passing objects & arrays |
| [`02_scopes.js`](./03_basic/02_scopes.js) | Global vs. block scope, nested function scope, hoisting (`function` declaration vs. expression) |
| [`03_Arrow.js`](./03_basic/03_Arrow.js) | `this` in object methods vs. arrow functions, explicit vs. implicit returns, returning object literals |

</details>

<details>
<summary><strong>04_controls_flow — Conditionals, Switch & Truthiness</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`one.js`](./04_controls_flow/one.js) | `if` / `else if` / `else`, comparison operators, logical `&&` and `\|\|` |
| [`switch.js`](./04_controls_flow/switch.js) | `switch` statement, `case`, `break`, and `default` fallback |
| [`truthy.js`](./04_controls_flow/truthy.js) | Truthy/falsy rules, checking empty arrays/objects, Nullish Coalescing (`??`), Ternary (`? :`) |

</details>

<details>
<summary><strong>05_iterations — Loops & Array Higher-Order Methods</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`01_one.js`](./05_iterations/01_one.js) | `for` loops, nested multiplication tables, `break` & `continue` |
| [`02_two.js`](./05_iterations/02_two.js) | `while` and `do...while` loops |
| [`03_three.js`](./05_iterations/03_three.js) | `for...of` with arrays, strings, and `Map` (`new Map()`) |
| [`04_four.js`](./05_iterations/04_four.js) | `for...in` iteration over object keys and array indices |
| [`05_five.js`](./05_iterations/05_five.js) | `forEach()` with callbacks, arrow functions, `(item, index, arr)`, and object arrays |
| [`06_six.js`](./05_iterations/06_six.js) | `filter()` basics and filtering an array of book objects by genre/year |
| [`07_seven.js`](./05_iterations/07_seven.js) | `map()` transformations and method chaining (`.map().map().filter()`) |
| [`08_eight.js`](./05_iterations/08_eight.js) | `reduce()` accumulator pattern for sums and shopping cart totals |

</details>

<details>
<summary><strong>06_Dom & 08_events — DOM Manipulation, Events & Timers</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`06_Dom/01_one.html`](./06_Dom/01_one.html) | DOM tree basics; `innerText` vs. `textContent` vs. `innerHTML` |
| [`06_Dom/02_two.html`](./06_Dom/02_two.html) | Parent/child/sibling traversal (`children`, `firstElementChild`, `parentElement`, `childNodes`) |
| [`06_Dom/03_three.html`](./06_Dom/03_three.html) | Creating and styling DOM nodes (`createElement`, `createTextNode`, `appendChild`) |
| [`06_Dom/04_four.html`](./06_Dom/04_four.html) | Adding, replacing (`replaceWith`, `outerHTML`), and removing (`remove()`) list elements |
| [`08_events/one.html`](./08_events/one.html) | `addEventListener`, `stopPropagation`, `preventDefault`, event delegation to remove clicked images |
| [`08_events/two.html`](./08_events/two.html) | Delayed execution with `setTimeout` and cancellation via `clearTimeout` |
| [`08_events/three.html`](./08_events/three.html) | Repeating timers with `setInterval` (including arguments) and `clearInterval` |
| [`08_events/eventbasic.js`](./08_events/eventbasic.js) | Starter placeholder for event script experiments |

</details>

<details>
<summary><strong>09_advance_one — XHR, Promises, Async/Await & Fetch</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`01_API_request.html`](./09_advance_one/01_API_request.html) | Legacy `XMLHttpRequest`, `readyState` (`0`–`4`), `JSON.parse()` on the GitHub Users API |
| [`promise.js`](./09_advance_one/promise.js) | `new Promise()`, `resolve`/`reject`, `.then`/`.catch`/`.finally` chaining, `async`/`await` + `try`/`catch`, `fetch()` API |

</details>

<details>
<summary><strong>10_classes_and_oop — Prototypes, Classes, Inheritance & Descriptors</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`notes.md`](./10_classes_and_oop/notes.md) | Conceptual guide to OOP, prototypes, `new`, `this`, and the 4 pillars of OOP |
| [`oop.js`](./10_classes_and_oop/oop.js) | Object literals, constructor functions, and creating isolated instances with `new` |
| [`object.js`](./10_classes_and_oop/object.js) | Functions as objects, `.prototype` shared methods, and 4 steps behind `new` |
| [`prototype.js`](./10_classes_and_oop/prototype.js) | `Object.prototype`, `Array.prototype`, custom `String.prototype.trueLength`, `__proto__`, `Object.setPrototypeOf` |
| [`call.js`](./10_classes_and_oop/call.js) | Passing execution context across functions using `.call(this, ...)` |
| [`myclasses.js`](./10_classes_and_oop/myclasses.js) | ES6 `class` syntax vs. under-the-hood function + `.prototype` equivalence |
| [`inheritance.js`](./10_classes_and_oop/inheritance.js) | `extends`, `super()`, child-only methods, and `instanceof` checks |
| [`staticprop.js`](./10_classes_and_oop/staticprop.js) | `static` methods accessible on classes rather than instances |
| [`bind.html`](./10_classes_and_oop/bind.html) | Preserving class `this` context in DOM event listeners with `.bind(this)` |
| [`getter_setter.js`](./10_classes_and_oop/getter_setter.js) | ES6 class `get` and `set` accessors using `_property` backing fields |
| [`properties_get_set.js`](./10_classes_and_oop/properties_get_set.js) | Pre-ES6 getters/setters via `Object.defineProperty` |
| [`object_get_set.js`](./10_classes_and_oop/object_get_set.js) | Object literal getters/setters paired with `Object.create()` |
| [`mathpi.js`](./10_classes_and_oop/mathpi.js) | Inspecting `Math.PI` and customizing `writable` / `enumerable` descriptors |

</details>

<details>
<summary><strong>11_closure — Lexical Scoping & Closures</strong></summary>

| File | Topics Covered |
| :--- | :--- |
| [`clousre.html`](./11_closure/clousre.html) | Lexical scoping rules, closure "memory backpack" mental model, and reusable `clickHandler(color)` DOM factory |

</details>

---

## 🚀 Getting Started

### Prerequisites
- [**Node.js**](https://nodejs.org/) (v18+ recommended, matching the repo's dev container) for running `.js` files
- Any modern **web browser** (Chrome, Firefox, Edge, Safari) for `.html` DOM, Events, Closure, and Project files
- Optional: **VS Code** with the **Live Server** extension or **Dev Containers**

### 1. Clone the Repository
```bash
git clone https://github.com/atharv-0610/JS-learning.git
cd JS-learning
```

### 2. Run Node.js Lesson Scripts
Execute any `.js` file from the terminal:
```bash
node 01_basic/01_Variables.js
node 05_iterations/08_eight.js
node 09_advance_one/promise.js
node 10_classes_and_oop/prototype.js
```

### 3. Run Browser Lessons & Projects
- Open any `.html` file in `06_Dom/`, `08_events/`, `09_advance_one/`, or `11_closure/` in your browser (or via VS Code **Live Server**) and open **DevTools Console** (`F12`) to observe logs and experiment.
- For the DOM mini-projects, open [`07_projects/Video_35_Four_Project_Files/index.html`](./07_projects/Video_35_Four_Project_Files/index.html) for the interactive workbook, or open each project's `starter/index.html` to code directly in your editor.

### 4. Optional: Open in Dev Container / Codespaces
This repository includes [`.devcontainer/devcontainer.json`](./.devcontainer/devcontainer.json) configured with **Node.js 18**, Prettier, and VS Code editor presets — simply reopen the folder in a container in VS Code or launch it in GitHub Codespaces.

---

## 📂 Repository Structure

```text
JS-learning/
├── .devcontainer/
│   └── devcontainer.json          # Node.js 18 Dev Container & VS Code settings
├── .github/
│   └── dependabot.yml             # Weekly devcontainer dependency updates
├── 01_basic/                      # Variables, types, conversions, strings, math, dates
├── 02_basics/                     # Arrays & objects
├── 03_basic/                      # Functions, scopes, hoisting & arrow functions
├── 04_controls_flow/              # Conditionals, switch, truthy/falsy, ??, ternary
├── 05_iterations/                 # Loops & forEach / filter / map / reduce
├── 06_Dom/                        # DOM selection, traversal & manipulation
├── 07_projects/
│   └── Video_35_Four_Project_Files/
│       ├── 01-color-switcher/     # Starter & solution
│       ├── 02-bmi-calculator/     # Starter & solution
│       ├── 03-digital-clock/      # Starter & solution
│       ├── 04-guess-the-number/   # Starter & solution
│       ├── Questions_and_Solutions.md
│       └── index.html             # Interactive DOM project workbook
├── 08_events/                     # DOM events, propagation, setTimeout & setInterval
├── 09_advance_one/                # XMLHttpRequest, Promises, async/await & fetch
├── 10_classes_and_oop/            # Prototypes, classes, inheritance, bind/call, descriptors
├── 11_closure/                    # Lexical scoping & practical closures
└── README.md
```

---

## 💡 Tips for Learners

- **Experiment actively:** Many files include commented-out snippets so you can uncomment one section at a time and test edge cases.
- **Inspect both console & DevTools:** For `.html` lessons, always keep the browser Console open — several examples log DOM nodes, `readyState` changes, or event targets.
- **Practice before checking solutions:** In `07_projects/`, try implementing each `starter/script.js` (or using the interactive `index.html`) before comparing with `solution/script.js`.

---

## 🙏 Acknowledgements

- Curriculum flow and DOM project exercises follow concepts from the **Chai aur JavaScript** (*Chai aur code*) series by Hitesh Choudhary, adapted with personal examples, explanations, and practice notes.
- Maintained by [**Atharv Walekar (`atharv-0610`)**](https://github.com/atharv-0610).