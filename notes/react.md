# React Interview Notes

My React interview preparation notes, merged from two earlier files and deduplicated. Examples use function components and hooks unless the question is about class components. Snippets are separate files or fragments; they assume `import React from 'react'` where needed.

## Contents

1. [Basics](#1-basics)
2. [Components, state and props](#2-components-state-and-props)
3. [Rendering](#3-rendering)
4. [Events](#4-events)
5. [Virtual DOM, Shadow DOM and Fiber](#5-virtual-dom-shadow-dom-and-fiber)
6. [Class component lifecycle](#6-class-component-lifecycle)
7. [Refs](#7-refs)
8. [Hooks](#8-hooks)
9. [Reusing logic: mixins, render props, HOCs and hooks](#9-reusing-logic-mixins-render-props-hocs-and-hooks)
10. [Performance: `React.memo`](#10-performance-reactmemo)
11. [Props validation and naming rules](#11-props-validation-and-naming-rules)
12. [Styling](#12-styling)
13. [React Router](#13-react-router)
14. [ReactDOM and server-side rendering](#14-reactdom-and-server-side-rendering)
15. [Internationalisation with React Intl](#15-internationalisation-with-react-intl)
16. [Testing](#16-testing)
17. [Ecosystem and general questions](#17-ecosystem-and-general-questions)

---

## 1. Basics

### What is React?

React is a JavaScript **library** for building user interfaces out of reusable **components**. It was created at Facebook (Meta). React only handles the view layer; routing, data fetching and global state come from other libraries.

### React and MVC

MVC (Model-View-Controller) is an architectural pattern:

- **Model**: data and business logic
- **View**: the UI
- **Controller**: handles user input, updates the model and the view

React is not an MVC framework; it is the **V**. In practice a component often combines view and controller logic, and state plays the role of the model:

```jsx
import { useState } from 'react';

// Counter holds the data (state, "model") and handles input ("controller")
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// App only composes the UI ("view")
export default function App() {
  return (
    <div>
      <h1>React MVC Example</h1>
      <Counter />
    </div>
  );
}
```

### Building blocks of React

- **Components**: reusable pieces of UI
- **JSX**: HTML-like syntax for describing UI
- **Props**: inputs passed from parent to child
- **State**: data a component owns and can change
- **Hooks** (and lifecycle methods in class components): state and side effects
- **Virtual DOM and reconciliation**: efficient updates of the real DOM

### What is JSX?

JSX is a syntax extension for JavaScript that lets you write HTML-like markup inside JavaScript. It is syntactic sugar for `React.createElement(type, props, ...children)`.

```jsx
export default function Greeting() {
  return <h1 className="greeting">Hello, this is JSX!</h1>;
}
```

The same component without JSX:

```jsx
import { createElement } from 'react';

export default function Greeting() {
  return createElement('h1', { className: 'greeting' }, 'Hello, this is JSX!');
}
```

### How does the browser read JSX?

Browsers cannot read JSX. A compiler such as **Babel** (or the one built into Vite, esbuild, SWC) transpiles JSX into plain JavaScript (`React.createElement` or `jsx()` calls) before it runs in the browser.

### JSX vs HTML differences

| HTML | JSX |
| --- | --- |
| `<div class="my-class">` | `<div className="my-class">` (`class` is a reserved word in JS) |
| `<label for="name">` | `<label htmlFor="name">` |
| `<img src="img.jpg">` | `<img src="img.jpg" />` (every tag must be closed) |
| `style="background-color: red"` | `style={{ backgroundColor: 'red' }}` (an object, camelCase keys) |
| `<input type="checkbox" checked>` | `<input type="checkbox" checked={true} />` |
| `onclick="handle()"` | `onClick={handle}` |

### Print "Hello World"

```jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h1>Hello World</h1>;
}

createRoot(document.getElementById('root')).render(<App />);
```

### Element vs component

- An **element** is a plain, immutable object describing what should appear on screen. It is created by JSX or `React.createElement`.
- A **component** is a function (or class) that accepts props and **returns** elements. Components can have state and are the building blocks of the app.

```jsx
// element
const element = <div id="login-btn">Login</div>;
// equivalent:
// React.createElement('div', { id: 'login-btn' }, 'Login');
// which produces roughly:
// { type: 'div', props: { id: 'login-btn', children: 'Login' } }

// component
function LoginButton({ onLogin }) {
  return (
    <div id="login-btn" onClick={onLogin}>
      Login
    </div>
  );
}
// used as <LoginButton onLogin={handleLogin} />
```

### Comments in JSX

```jsx
function App() {
  // a normal JS comment outside the markup
  return (
    <div>
      {/* a comment inside JSX must be wrapped in braces */}
      <p>Hello</p>
    </div>
  );
}
```

## 2. Components, state and props

### Function vs class components

A component is a reusable block of UI and logic. There are two kinds:

```jsx
// function component (recommended)
function Welcome() {
  return <h1>Hello, Alice</h1>;
}

// class component (older style)
import { Component } from 'react';
class WelcomeClass extends Component {
  render() {
    return <h1>Welcome message</h1>;
  }
}
```

| Function component | Class component |
| --- | --- |
| A plain function that takes props and returns JSX | A class extending `React.Component` with a `render()` method |
| State and side effects through hooks (`useState`, `useEffect`) | `this.state`, `this.setState` and lifecycle methods |
| No `this`, no constructor | Needs `this` and often `bind` |
| Less boilerplate; the modern default | Still needed for error boundaries and in older code |

The same counter in both styles:

```jsx
import { useState, Component } from 'react';

export function FunctionalCounter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h3>Counter using a function component</h3>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>Add</button>
    </div>
  );
}

export class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.increase = this.increase.bind(this);
  }
  increase() {
    this.setState({ count: this.state.count + 1 });
  }
  render() {
    return (
      <div>
        <h3>Counter using a class component</h3>
        <h2>{this.state.count}</h2>
        <button onClick={this.increase}>Add</button>
      </div>
    );
  }
}
```

### State

State is data that a component owns and that can change over time (form input, a counter, fetched data). It is private to the component, which decides whether to pass it down. Updating state re-renders the component and its children.

```jsx
import { Component } from 'react';

export default class Counter extends Component {
  state = { count: 0 };

  // use the updater form when the new state depends on the previous one
  increment = () => this.setState((prev) => ({ count: prev.count + 1 }));
  decrement = () => this.setState((prev) => ({ count: prev.count - 1 }));

  render() {
    return (
      <div>
        <h1>The current count is: {this.state.count}</h1>
        <button onClick={this.increment}>increase</button>
        <button onClick={this.decrement}>decrease</button>
      </div>
    );
  }
}
```

`setState` merges the object you pass into the existing state (you can update only some keys) and schedules a re-render. In function components, `useState` does the same job but **replaces** the value instead of merging.

### How is state managed?

- **Local state** in a component: `useState` or `useReducer`.
- **Shared state**: lift state up to the closest common parent and pass it down as props.
- **Global state**: the Context API, or libraries such as Redux, Zustand or MobX.
- **Server state**: libraries such as TanStack Query or SWR.

### Props

Props (properties) are the inputs of a component, passed from parent to child like HTML attributes. They are **read-only** in the child.

```jsx
function Child({ name, age }) {
  return (
    <div>
      <p>{name}</p>
      <p>{age}</p>
    </div>
  );
}

export default function Parent() {
  return (
    <div>
      <Child name="Alice" age={34} />
      <Child name="Bob" age={25} />
    </div>
  );
}
```

In a class component props are read with `this.props`:

```jsx
import { Component } from 'react';

class Child extends Component {
  render() {
    return (
      <div>
        <h2>Hello, {this.props.name}</h2>
        <h3>Our user id is {this.props.userId}</h3>
      </div>
    );
  }
}

export default class App extends Component {
  render() {
    return <Child name="user" userId="1111" />;
  }
}
```

### State vs props

| State | Props |
| --- | --- |
| Owned and managed by the component itself | Passed in from the parent |
| Can be changed (`setState`, `useState` setter) | Read-only inside the child |
| Changes trigger a re-render of the component and its children | New props from the parent trigger a re-render of the child |
| Used for data that changes over time | Used to configure and reuse components |

### Why can't a child update its props?

Props belong to the parent. If a child could change them, data would change in places the parent does not know about and the flow would become unpredictable. To change the data, the parent passes a callback and the child calls it.

### Stateful vs stateless components

```jsx
import { useState } from 'react';

// stateful: manages its own internal data
export function StatefulCounter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// stateless (presentational): renders only from props
export function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```

### Unidirectional vs two-way data flow

React uses **one-way (unidirectional)** data flow: the parent owns the state and passes it down as props. A child cannot change the parent's data directly.

```jsx
// Parent.jsx
import Child from './Child';

export default function Parent() {
  const message = 'hello from the parent';
  return (
    <div>
      <h1>Parent component</h1>
      <Child message={message} />
    </div>
  );
}

// Child.jsx
export default function Child({ message }) {
  return <p>Received message: {message}</p>;
}
```

Two-way binding (as in Angular's `[(ngModel)]`) is imitated in React by passing the state **and** its setter down, so the child can update the parent through a callback. This is still one-way data flow: the child asks the parent to change its own state.

```jsx
// Parent.jsx
import { useState } from 'react';
import InputChild from './InputChild';

export default function Parent() {
  const [inputValue, setInputValue] = useState('');
  return (
    <div>
      <h1>Parent: {inputValue}</h1>
      <InputChild inputValue={inputValue} onChange={setInputValue} />
    </div>
  );
}

// InputChild.jsx
export default function InputChild({ inputValue, onChange }) {
  return <input type="text" value={inputValue} onChange={(e) => onChange(e.target.value)} />;
}
```

### Composable components

Composition means building complex UIs from small, reusable components, for example a form made of input and button components. `children` lets a component wrap any content.

```jsx
function InputField({ label, type = 'text', ...rest }) {
  return (
    <div>
      <label>
        {label} <input type={type} {...rest} />
      </label>
    </div>
  );
}

function SubmitButton({ children, ...rest }) {
  return (
    <button type="submit" {...rest}>
      {children}
    </button>
  );
}

export default function Form() {
  return (
    <form>
      <InputField label="Name:" name="name" />
      <InputField label="Email:" type="email" name="email" />
      <SubmitButton>Submit</SubmitButton>
    </form>
  );
}
```

A reusable button configured through props:

```jsx
function ReusableButton({ onClick, children, style }) {
  return (
    <button onClick={onClick} style={style}>
      {children}
    </button>
  );
}

export default function Buttons() {
  return (
    <div>
      <ReusableButton onClick={() => alert('button 1 clicked')} style={{ backgroundColor: 'blue', color: 'white' }}>
        Button 1
      </ReusableButton>
      <ReusableButton onClick={() => alert('button 2 clicked')} style={{ backgroundColor: 'green', color: 'white' }}>
        Button 2
      </ReusableButton>
    </div>
  );
}
```

## 3. Rendering

### `render()` and re-rendering

In a class component, `render()` returns the JSX to display. It must be pure: no state updates or side effects. React calls it on mount and whenever state or props change.

```jsx
import { Component } from 'react';

export default class App extends Component {
  state = {
    partyDays: [
      { id: '123', day: 'Monday' },
      { id: '234', day: 'Wednesday' },
      { id: '345', day: 'Thursday' },
    ],
  };

  render() {
    return (
      <div style={{ textAlign: 'center', color: 'green' }}>
        <p>We party {this.state.partyDays.length} days a week</p>
      </div>
    );
  }
}
```

When a parent's state changes, the parent re-renders and passes new props, so the child re-renders too:

```jsx
import { useState } from 'react';

function Child({ message }) {
  return <p>{message}</p>;
}

export default function App() {
  const [message, setMessage] = useState('hello world');
  return (
    <div>
      <h1>Parent component</h1>
      <button onClick={() => setMessage('hello React')}>change message</button>
      <Child message={message} />
    </div>
  );
}
```

### Lists, keys and loops in JSX

JSX has no `for` loop; use an expression inside `{}`, usually `.map()`, which returns a new array of elements.

```jsx
export default function FruitList() {
  const fruits = ['apple', 'banana', 'orange'];
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
```

**Keys** are a special prop that tells React which item is which between renders, so it can tell what was added, removed, changed or reordered. A key must be unique **among siblings** (not globally) and stable across renders: use an id from the data.

```jsx
function MenuItem({ item }) {
  return <li>{item}</li>;
}

function NavMenu({ menuItems }) {
  return (
    <ul>
      {menuItems.map((item) => (
        <MenuItem key={item.toString()} item={item} />
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <NavMenu menuItems={[1, 2, 3, 4, 5]} />
      <NavMenu menuItems={[1, 2, 3, 4, 5]} /> {/* same keys in another list are fine */}
    </>
  );
}
```

### Using the index as a key

Using the array index as key works for static lists, but causes problems when items are added, removed or reordered: the key follows the **position**, not the item, so React may reuse the wrong component, keep the wrong input state, and re-render more than necessary. Prefer a stable id:

```jsx
const items = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Carol' },
];

export function ItemList() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

### Conditional rendering

```jsx
// 1. if / else
function GreetingIf({ isLoggedIn }) {
  if (isLoggedIn) return <h1>Welcome back</h1>;
  return <h1>Please sign in</h1>;
}

// 2. ternary operator
function GreetingTernary({ isLoggedIn }) {
  return <h1>{isLoggedIn ? 'Welcome back' : 'Please sign in'}</h1>;
}

// 3. logical &&
function Mailbox({ messages }) {
  return (
    <div>
      <h1>Hello</h1>
      {messages.length > 0 && <h2>You have {messages.length} unread messages</h2>}
    </div>
  );
}
```

Avoid `{count && <Item />}` when `count` can be `0`: React renders the `0`. Use `{count > 0 && ...}`.

Login / logout example with a class component:

```jsx
import { Component } from 'react';

function Message({ isLoggedIn }) {
  return <h1>{isLoggedIn ? 'Welcome User' : 'Please login'}</h1>;
}

export default class HomePage extends Component {
  state = { isLoggedIn: false };

  login = () => this.setState({ isLoggedIn: true });
  logout = () => this.setState({ isLoggedIn: false });

  render() {
    const { isLoggedIn } = this.state;
    return (
      <div>
        <Message isLoggedIn={isLoggedIn} />
        {isLoggedIn ? <button onClick={this.logout}>logout</button> : <button onClick={this.login}>login</button>}
      </div>
    );
  }
}
```

### Switching between components

"Switching" means rendering a different component depending on a condition, the URL or a step.

```jsx
import { useState } from 'react';

function Dashboard() {
  return <h1>Welcome to the dashboard</h1>;
}
function Login() {
  return <h1>Please login to continue</h1>;
}

// 1. based on a condition
export function AuthSwitch() {
  const [isLoggedIn, setLoggedIn] = useState(false);
  return (
    <div>
      {isLoggedIn ? <Dashboard /> : <Login />}
      <button onClick={() => setLoggedIn(!isLoggedIn)}>{isLoggedIn ? 'logout' : 'login'}</button>
    </div>
  );
}

// 2. based on a step in a wizard
export function Wizard() {
  const [step, setStep] = useState(1);
  return (
    <div>
      {step === 1 && <h1>This is step 1</h1>}
      {step === 2 && <h1>This is step 2</h1>}
      {step === 3 && <h1>This is step 3</h1>}
      {step < 3 && <button onClick={() => setStep(step + 1)}>Next</button>}
    </div>
  );
}

// 3. based on the URL: see React Router below
```

### Fragments

A fragment groups several elements without adding an extra node to the DOM. A component must return a single root, and a fragment provides it.

```jsx
import { Fragment } from 'react';

export function WithFragment() {
  return (
    <Fragment>
      <h1>Title</h1>
      <p>Paragraph</p>
    </Fragment>
  );
}

// short syntax (cannot take a key; use <Fragment key={...}> inside lists)
export function WithShortSyntax() {
  return (
    <>
      <h1>Title</h1>
      <p>Paragraph</p>
    </>
  );
}
```

**Why a fragment instead of a `<div>`?** It keeps the DOM smaller and cleaner, and it does not break layouts that depend on direct parent-child relationships, such as CSS flexbox/grid or `<table>` rows (`<tr>` must contain `<td>` directly).

### Portals

A portal renders children into a DOM node **outside** the parent component's DOM hierarchy, while keeping them in the React tree (context and event bubbling still work). Typical uses: modals, tooltips, dropdowns that must not be clipped by `overflow: hidden` or `z-index`.

```jsx
import { useState } from 'react';
import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return createPortal(
    <div className="modal">
      <h1>I am a modal</h1>
      <button onClick={onClose}>close</button>
    </div>,
    document.getElementById('modal-root'), // a separate element in index.html
  );
}

export default function PortalDemo() {
  const [isModalOpen, setModalOpen] = useState(false);
  return (
    <div>
      <h1>Portal</h1>
      <button onClick={() => setModalOpen(true)}>open modal</button>
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
```

### `dangerouslySetInnerHTML`

React's replacement for `innerHTML`. It inserts raw HTML, which is unsafe with untrusted content because it opens the door to cross-site scripting (XSS). Sanitise the HTML first (for example with DOMPurify).

```jsx
export default function RawHtml() {
  const htmlContent = '<h1>This is a heading</h1><p>This is a paragraph.</p>';
  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
```

### Pretty-printing JSON

Convert the object to an indented string with `JSON.stringify(value, null, 2)` and show it in a `<pre>` element.

```jsx
function PrintJson({ data }) {
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

export default function App() {
  return <PrintJson data={{ name: 'Alice', skills: ['React', 'Node'] }} />;
}
```

### Re-render on window resize

Store the size in state and update it from a `resize` listener. Remove the listener in the cleanup function.

```jsx
import { useState, useEffect } from 'react';

export default function WindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []); // add the listener once, on mount

  return (
    <p>
      {size.width}px x {size.height}px
    </p>
  );
}
```

## 4. Events

### Handling events

```jsx
export default function App() {
  function handleClick() {
    alert('Button clicked');
  }
  return (
    <div className="App">
      <button onClick={handleClick}>Click for alert</button>
    </div>
  );
}
```

### React events vs HTML events

| HTML / native DOM | React |
| --- | --- |
| Lowercase names: `onclick`, `onmouseover` | camelCase: `onClick`, `onMouseOver` |
| Handler is a string: `onclick="activateLasers()"` | Handler is a function reference: `onClick={activateLasers}` |
| `return false` prevents the default action | Call `event.preventDefault()` explicitly |
| Native event object | `SyntheticEvent` wrapper |

```html
<!-- HTML -->
<button onclick="activateLasers()">Activate</button>
<a href="#" onclick="console.log('The link was clicked.'); return false;">Click me</a>
```

```jsx
// React
function Link() {
  function handleClick(event) {
    event.preventDefault();
    console.log('The link was clicked.');
  }
  return (
    <a href="#" onClick={handleClick}>
      Click me
    </a>
  );
}
```

### Synthetic events

React wraps native browser events in a `SyntheticEvent` object with the same interface (`target`, `preventDefault()`, `stopPropagation()`, ...) across all browsers. The underlying browser event is available as `event.nativeEvent`.

```jsx
export default function TitleInput() {
  function handleChange(event) {
    console.log(event.target.value);
    console.log(event.nativeEvent); // the original browser event
  }
  return <input name="title" onChange={handleChange} />;
}
```

### Pointer events

Pointer events handle mouse, touch and pen input with one API.

```jsx
export default function PointerDemo() {
  return (
    <div
      onPointerDown={(e) => console.log('pointer down at', e.clientX, e.clientY)}
      onPointerMove={(e) => console.log('pointer move at', e.clientX, e.clientY)}
      onPointerUp={(e) => console.log('pointer released at', e.clientX, e.clientY)}
      onPointerCancel={() => console.log('pointer cancelled, e.g. by scrolling')}
    >
      Click, touch or move the pointer here
    </div>
  );
}
```

## 5. Virtual DOM, Shadow DOM and Fiber

### Virtual DOM

The virtual DOM is a lightweight in-memory representation of the UI. Changing the real DOM is relatively slow, so React works on the virtual copy first:

1. **Initial render**: React builds the virtual DOM tree and creates the real DOM from it.
2. **Update**: when state or props change, the affected components re-render and produce a new virtual DOM tree.
3. **Diffing**: React compares the new tree with the previous one.
4. **Reconciliation / commit**: React applies only the minimal set of changes to the real DOM.

### Shadow DOM vs Virtual DOM

| | Shadow DOM | Virtual DOM |
| --- | --- | --- |
| What it is | A browser feature (Web Components) | A technique used by libraries such as React |
| Purpose | Encapsulation: styles and markup of a component are isolated from the rest of the page | Performance: compute minimal updates before touching the real DOM |
| Where it lives | A separate, real DOM subtree attached to an element | A JavaScript object tree in memory |

### React Fiber

Fiber is React's reconciliation engine since React 16. It splits rendering work into small units that can be **paused, prioritised, reused or discarded**. Urgent updates (typing, clicking) can interrupt less urgent ones (rendering a big list), so the UI stays responsive. Fiber is also the base for error boundaries, Suspense and concurrent features such as `useTransition`.

```jsx
import { useState, useTransition } from 'react';

export default function HeavyList() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(() => Array.from({ length: 2000 }, (_, i) => i));
  const [isPending, startTransition] = useTransition();

  const updateList = () => {
    // mark the heavy update as low priority so clicks stay responsive
    startTransition(() => setItems((prev) => prev.map((item) => item + 1)));
  };

  return (
    <div>
      <button onClick={updateList}>update heavy list {isPending && '...'}</button>
      <button onClick={() => setCount(count + 1)}>increment counter {count}</button>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
```

## 6. Class component lifecycle

Lifecycle methods run at specific moments in a class component's life.

**Mounting** (in order):

1. `constructor(props)`: initialise state, bind methods
2. `static getDerivedStateFromProps(props, state)`: return an object to update state from props (rarely needed)
3. `render()`: return the JSX
4. `componentDidMount()`: runs once after the component is in the DOM; start data fetching, subscriptions, timers

**Updating**: `getDerivedStateFromProps` → `shouldComponentUpdate` → `render` → `getSnapshotBeforeUpdate` → `componentDidUpdate`

**Unmounting**: `componentWillUnmount()`: clean up timers, subscriptions and listeners

**Error handling**: `static getDerivedStateFromError()` and `componentDidCatch()` (error boundaries)

```jsx
import { Component } from 'react';

export default class Lifecycle extends Component {
  constructor(props) {
    super(props);
    this.state = { name: 'Alice' }; // 1. constructor
  }

  componentDidMount() {
    // 4. after the first render: change the name after 2 seconds
    this.timer = setTimeout(() => this.setState({ name: 'Bob' }), 2000);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  render() {
    return <h1>Welcome {this.state.name}</h1>; // 3. render
  }
}
```

### `getDerivedStateFromProps`

```jsx
import { Component } from 'react';

class Child extends Component {
  state = { name: 'Alice' };

  static getDerivedStateFromProps(props, state) {
    if (props.name !== state.name) {
      return { name: props.name }; // update state from props
    }
    return null; // no change
  }

  render() {
    return <div>My name is {this.state.name}</div>;
  }
}

export default function App() {
  return <Child name="Bob" />; // renders "My name is Bob"
}
```

### `setState` in an event

```jsx
import { Component } from 'react';

export default class Greeting extends Component {
  state = { greeting: 'Click the button to receive a message' };

  updateState = () => this.setState({ greeting: 'Welcome to the greeting portal!' });

  render() {
    return (
      <div>
        <p>{this.state.greeting}</p>
        <button onClick={this.updateState}>Click me</button>
      </div>
    );
  }
}
```

### `shouldComponentUpdate`

Return `false` to skip a re-render. `React.PureComponent` implements a shallow comparison of props and state for you.

```jsx
import { Component } from 'react';

export default class CounterDisplay extends Component {
  shouldComponentUpdate(nextProps) {
    return nextProps.value !== this.props.value; // re-render only when value changes
  }

  render() {
    console.log('CounterDisplay rendered');
    return (
      <div>
        <h3>{this.props.value}</h3>
        <button onClick={this.props.onClick}>Add</button>
      </div>
    );
  }
}
```

## 7. Refs

Refs give direct access to a DOM element (or keep a mutable value) without causing a re-render. Use them for focus, text selection, media playback, measuring elements and integrating non-React libraries. Prefer props and state for everything else.

### Controlled input vs callback ref (class components)

```jsx
import { Component } from 'react';

// without a ref: read the value from the event
export class WithoutRef extends Component {
  state = { sayings: '' };
  update = (e) => this.setState({ sayings: e.target.value });
  render() {
    return (
      <div>
        Alice says <input type="text" onChange={this.update} />
        <em>{this.state.sayings}</em>
      </div>
    );
  }
}

// with a callback ref: read the value from the DOM node
export class WithCallbackRef extends Component {
  state = { sayings: '' };
  update = () => this.setState({ sayings: this.input.value });
  render() {
    return (
      <div>
        Alice says{' '}
        <input
          type="text"
          ref={(node) => {
            this.input = node;
          }}
          onChange={this.update}
        />
        <em>{this.state.sayings}</em>
      </div>
    );
  }
}
```

### `useRef`

`useRef` returns an object `{ current }` that persists between renders. Changing `ref.current` does **not** re-render.

```jsx
import { useRef } from 'react';

export default function FocusTextarea() {
  const textareaRef = useRef(null);

  const handleClick = () => {
    textareaRef.current.value = 'The quick brown fox jumps over the lazy dog';
    textareaRef.current.focus();
  };

  return (
    <>
      <button onClick={handleClick}>action</button>
      <label>Click the button to focus and fill the textarea</label>
      <textarea ref={textareaRef} />
    </>
  );
}
```

### Focus an input on page load

```jsx
import { useEffect, useRef } from 'react';

export default function AutoFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); // runs once after the first render
  }, []);

  return <input ref={inputRef} type="text" placeholder="this will focus on load" />;
}
```

### `forwardRef` and `useImperativeHandle`

`forwardRef` lets a parent pass a ref through a component to a child DOM node. `useImperativeHandle` customises what the parent can access through that ref, instead of exposing the whole DOM node. (In React 19, `ref` can be passed as a normal prop and `forwardRef` is no longer required.)

```jsx
// Input.jsx
import { useRef, useImperativeHandle, forwardRef } from 'react';

function Input(props, ref) {
  const inputRef = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(), // only "focus" is exposed to the parent
  }));
  return <input ref={inputRef} {...props} placeholder="type here" />;
}
export default forwardRef(Input);

// App.jsx
import { useRef } from 'react';
import Input from './Input';

export default function App() {
  const inputRef = useRef(null);
  return (
    <div>
      <Input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus the input</button>
    </div>
  );
}
```

## 8. Hooks

Hooks (React 16.8) let function components use state, effects, context, refs and more. Before hooks, a function component that needed state had to be converted into a class.

**Rules of hooks**: call hooks only at the top level of a component or custom hook (not inside loops, conditions or nested functions), and only from React functions.

Main categories: state (`useState`, `useReducer`), context (`useContext`), refs (`useRef`, `useImperativeHandle`), effects (`useEffect`, `useLayoutEffect`), performance (`useMemo`, `useCallback`, `useTransition`).

### `useState`

`useState(initialValue)` returns an array of two items: the current value and a setter function. Calling the setter updates the value and re-renders the component.

```jsx
import { useState } from 'react';

export default function ClickCounter() {
  const [clicks, setClicks] = useState(0);
  return (
    <div>
      <p>You clicked {clicks} times</p>
      <button onClick={() => setClicks(clicks + 1)}>click me</button>
    </div>
  );
}
```

### `useReducer`

An alternative to `useState` for more complex state logic: a reducer function receives the current state and an action and returns the new state.

```jsx
import { useReducer } from 'react';

const initialState = 0;

function reducer(state, action) {
  switch (action) {
    case 'add':
      return state + 1;
    case 'subtract':
      return state - 1;
    case 'reset':
      return 0;
    default:
      throw new Error('unexpected action');
  }
}

export default function Counter() {
  const [count, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => dispatch('add')}>add</button>
      <button onClick={() => dispatch('subtract')}>subtract</button>
      <button onClick={() => dispatch('reset')}>reset</button>
    </div>
  );
}
```

### `useEffect`

Runs side effects (data fetching, subscriptions, timers, changing `document.title`) **after** React has updated the DOM and the browser has painted.

- No dependency array: runs after every render.
- `[]`: runs once after the first render (and the cleanup on unmount).
- `[a, b]`: runs after the first render and whenever `a` or `b` changes.
- The returned function is the **cleanup**, run before the next effect and on unmount.

```jsx
import { useState, useEffect } from 'react';

export default function HookCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `You clicked ${count} times`;
  }, [count]);

  return <button onClick={() => setCount((prev) => prev + 1)}>Click {count} times</button>;
}
```

### `useLayoutEffect`

Same signature as `useEffect`, but it runs **synchronously after React updates the DOM and before the browser paints**. Use it only when you must measure layout or adjust the DOM before the user sees it (to avoid flicker); it blocks painting, so prefer `useEffect` otherwise.

```jsx
import { useLayoutEffect, useEffect, useState } from 'react';

export default function LayoutEffectDemo() {
  const [value, setValue] = useState('GFG');

  useLayoutEffect(() => {
    console.log('useLayoutEffect called with', value);
  }, [value]);

  useEffect(() => {
    const id = setTimeout(() => setValue('GeeksForGeeks'), 2000);
    return () => clearTimeout(id);
  }, []);

  return <h1 style={{ color: 'green', textAlign: 'center' }}>{value}</h1>;
}
```

### async/await in React

An effect callback cannot itself be `async` (it must return nothing or a cleanup function), so define an async function inside the effect and **call** it.

```jsx
import { useState, useEffect } from 'react';

export default function Post() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        setData(await response.json());
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```

## 9. Reusing logic: mixins, render props, HOCs and hooks

### Mixins (legacy)

Mixins were a way to share behaviour between components created with the old `React.createClass` API, which no longer exists in React. They caused name clashes and made it hard to see where behaviour came from. Today, use custom hooks (or HOCs).

```jsx
// Legacy API, shown for reference only (removed from React)
// var MyComponent = createReactClass({
//   mixins: [LoggingMixin],
//   render() { return <button onClick={this.handleClick}>Click me</button>; },
// });

// modern replacement: a custom hook
import { useEffect } from 'react';

function useLogging(name) {
  useEffect(() => {
    console.log(`${name} mounted`);
  }, [name]);
}

export default function MyComponent() {
  useLogging('MyComponent');
  return <div>Hello world</div>;
}
```

### Render props

A component receives a function as a prop and calls it to decide what to render.

```jsx
import { useState, useEffect } from 'react';

function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return render(position);
}

export default function App() {
  return <MouseTracker render={({ x, y }) => <h1>The mouse is at ({x}, {y})</h1>} />;
}
```

### Higher-order components (HOC)

A function that takes a component and returns a new component with extra props or behaviour.

```jsx
import { useState, useEffect } from 'react';

function withMousePosition(WrappedComponent) {
  return function WithMousePosition(props) {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    useEffect(() => {
      const handleMouseMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
    return <WrappedComponent {...props} position={position} />;
  };
}

function DisplayMousePosition({ position }) {
  return (
    <h1>
      The mouse is at ({position.x}, {position.y})
    </h1>
  );
}

export default withMousePosition(DisplayMousePosition);
```

### Custom hooks (why hooks are usually better)

The same logic as a custom hook:

```jsx
import { useState, useEffect } from 'react';

function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  return position;
}

export default function DisplayMousePosition() {
  const { x, y } = useMousePosition();
  return (
    <h1>
      The mouse is at ({x}, {y})
    </h1>
  );
}
```

Hooks are simpler than render props and HOCs: no extra wrapper components in the tree ("wrapper hell"), no prop-name collisions or prop forwarding, and the source of each value is explicit.

## 10. Performance: `React.memo`

Memoising a component caches its rendered output. `React.memo(Component)` skips re-rendering when the props are the same as last time (shallow comparison), like `PureComponent` for function components.

```jsx
import { memo, useState } from 'react';

const EmployeeProfile = memo(function EmployeeProfile({ name, email }) {
  console.log('EmployeeProfile rendered');
  return (
    <>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
    </>
  );
});

export default function EmployeeForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="name" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
      {/* typing here does not re-render EmployeeProfile */}
      <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="notes" />
      <EmployeeProfile name={name} email={email} />
    </>
  );
}
```

A custom comparison function receives the previous and next props and returns `true` if they are **equal** (skip the render):

```jsx
import { memo } from 'react';

const Profile = memo(
  function Profile({ name, age }) {
    return (
      <div>
        <h1>{name}</h1>
        <p>Age: {age}</p>
      </div>
    );
  },
  (prevProps, nextProps) => prevProps.age === nextProps.age, // re-render only when age changes
);
export default Profile;
```

**Gotcha**: objects, arrays and functions created during render are new references every time, so the shallow comparison fails and the memoised child re-renders anyway. Stabilise them with `useMemo` / `useCallback`.

```jsx
import { memo, useState, useMemo } from 'react';

const Child = memo(function Child({ data }) {
  console.log('Child rendered');
  return <div>{data.key}</div>;
});

export default function Parent() {
  const [count, setCount] = useState(0);
  // const data = { key: 'value' };            // new object each render -> Child re-renders
  const data = useMemo(() => ({ key: 'value' }), []); // same object -> Child skipped
  return (
    <div>
      <Child data={data} />
      <button onClick={() => setCount(count + 1)}>Increment {count}</button>
    </div>
  );
}
```

## 11. Props validation and naming rules

### PropTypes

`prop-types` is a separate package (not built into React) that checks the types of props **at runtime in development** and logs warnings. React 19 no longer runs `propTypes` checks; TypeScript is the common choice now.

```jsx
import PropTypes from 'prop-types';

function UserCard({ name, age, isActive, id }) {
  return (
    <div>
      <h1>Name: {name}</h1>
      <p>Age: {age}</p>
      <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
      <p>Id: {id}</p>
    </div>
  );
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  isActive: PropTypes.bool.isRequired,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default UserCard;
```

Validating an array of objects with a given shape:

```jsx
import PropTypes from 'prop-types';

function ProductList({ products }) {
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          <strong>{p.name}</strong> - ${p.price}
        </li>
      ))}
    </ul>
  );
}

ProductList.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

export default function App() {
  const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Phone', price: 799 },
  ];
  return <ProductList products={products} />;
}
```

### Static type checking

Static typing checks the types of variables, props and state **before** the code runs (at compile time). For React this usually means TypeScript (or Flow). PropTypes, in contrast, check only at runtime.

### Risks of spreading props (`{...props}`)

1. Unknown props reach the DOM and cause warnings (`customProp` is not a valid DOM attribute).
2. Props can silently override each other, depending on the order of the spread.
3. It is harder to see which props a component actually uses.

```jsx
// risky: everything in props, including non-DOM props, lands on <button>
function RiskyButton(props) {
  return <button {...props}>Click me</button>;
}

// better: take out what you use, forward only the rest
function SafeButton({ label, onClick, customProp, ...domProps }) {
  return (
    <button {...domProps} onClick={onClick}>
      {label}
    </button>
  );
}

// or list the props explicitly
function ExplicitButton({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}
```

### Component naming rules

- Component names must start with a **capital letter**. Lowercase tags (`<div>`, `<span>`) are treated as built-in DOM elements; capitalised tags (`<MyComponent />`) are treated as components.
- The name must be a valid JavaScript identifier: `My-component` or `My component` are syntax errors.
- A default export can be imported under any name, but keeping the file name, export name and import name the same avoids confusion.
- Avoid names that shadow built-ins (`Array`, `String`, `Object`) or library names you also import (`React`, `Component`).

```jsx
function MyComponent() {             // valid
  return <div>Hello</div>;
}
const AnotherComponent = () => <div>Another component</div>; // valid

// function mycomponent() {}         // works as a function, but <mycomponent /> is treated as an HTML tag
// function My-component() {}        // SyntaxError
```

### Custom DOM attributes (React 16)

Before React 16, unknown attributes in JSX were dropped. Since React 16, unknown attributes are passed through to the DOM:

```jsx
<div mycustomattribute="something" />
// React 15 rendered: <div></div>
// React 16+ renders: <div mycustomattribute="something"></div>
```

Prefer `data-*` attributes for custom data.

## 12. Styling

### Inline styles

The `style` prop takes an object with camelCase property names.

```jsx
export default function StyledDiv() {
  const divStyle = {
    backgroundColor: 'lightblue',
    padding: '20px',
    fontSize: '18px',
  };
  return <div style={divStyle}>This div uses an inline style object</div>;
}
```

### Combining several style objects

```jsx
const style1 = { color: 'blue', fontSize: '16px' };
const style2 = { backgroundColor: 'yellow', padding: '10px' };

export default function Combined() {
  return <div style={{ ...style1, ...style2 }}>This div has combined styles.</div>;
  // or: style={Object.assign({}, style1, style2)}
}
```

### Vendor prefixes in inline styles

Some CSS features need browser-specific prefixes. In inline styles they are written in camelCase with a capital first letter (except `ms`).

```jsx
export default function Rotated() {
  const styles = {
    transform: 'rotate(45deg)',
    WebkitTransform: 'rotate(45deg)', // Safari and older Chrome
    MozTransform: 'rotate(45deg)',    // older Firefox
    msTransform: 'rotate(45deg)',     // Internet Explorer
  };
  return <div style={styles}>Vendor prefixes example</div>;
}
```

### Scoped (modular) styles

Plain CSS is global, so class names from different components can clash. Scoped approaches limit styles to one component: **CSS Modules** (`Button.module.css`, class names are made unique at build time), CSS-in-JS libraries such as **styled-components** or **Emotion**, and utility-first CSS such as **Tailwind**.

### Accessible labels

Connect a `<label>` to its input with `htmlFor` (JSX for the HTML `for` attribute) so screen readers announce it and clicking the label focuses the input.

```jsx
<>
  <label htmlFor="username">Username</label>
  <input id="username" type="text" />
</>
```

## 13. React Router

React Router is a routing library: it maps URLs to components and lets users navigate without a full page reload (client-side routing in a single-page app). React itself has no router.

### Basic setup (v6)

- `BrowserRouter`: wraps the app and keeps the UI in sync with the URL using the browser History API
- `Routes`: container that picks the best-matching `Route`
- `Route`: maps a `path` to an `element`
- `Link` / `NavLink`: navigation links without page reloads

```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return <h1>Home Page</h1>;
}
function About() {
  return <h1>About Page</h1>;
}
function Contact() {
  return <address>221B Example Street, Sample City</address>;
}
function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/">Go back to Home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} /> {/* catch-all: 404 page */}
      </Routes>
    </BrowserRouter>
  );
}
```

In React Router v4/v5 the container was `<Switch>`, routes used `component={Home}` or children, and the 404 page was a last `<Route>` without a `path`:

```jsx
// React Router v5
// <Switch>
//   <Route exact path="/" component={Home} />
//   <Route path="/about" component={About} />
//   <Route component={NotFound} />
// </Switch>
```

### Router types

| Router | How it works | Use case |
| --- | --- | --- |
| `BrowserRouter` | HTML5 History API (`pushState`), clean URLs like `/about` | Normal web apps where the server returns `index.html` for every route |
| `HashRouter` | Keeps the route in the URL hash: `/#/about` | Static hosting that cannot rewrite URLs (e.g. GitHub Pages) |
| `MemoryRouter` | Keeps history in memory, not in the address bar | Tests, non-browser environments |
| `StaticRouter` | Renders a fixed location | Server-side rendering in a custom Node.js SSR setup |
| `Router` | Low-level base used by the others | Custom integrations; rarely used directly |

### Navigating in code: push vs replace

- **push** adds a new entry to the history stack; the back button returns to the previous page.
- **replace** replaces the current entry; the back button skips it. Useful after login or after submitting a form.

```jsx
import { useNavigate } from 'react-router-dom';

export default function NavButtons() {
  const navigate = useNavigate(); // v6 (v5 used useHistory: history.push / history.replace)
  return (
    <>
      <button onClick={() => navigate('/about')}>Go to About (push)</button>
      <button onClick={() => navigate('/', { replace: true })}>Go Home (replace)</button>
      <button onClick={() => navigate(-1)}>Back</button>
    </>
  );
}
```

### React Router vs the `history` library

`history` is a low-level library that only manages session history (push, replace, listen). React Router is built on top of it and adds route matching, nested routes, links and hooks.

```js
import { createBrowserHistory } from 'history';

const history = createBrowserHistory();
history.listen(({ location }) => console.log(`The current URL is ${location.pathname}`));
history.push('/about');
```

### Query parameters

```jsx
// v6: useSearchParams
import { useSearchParams } from 'react-router-dom';

export function Example() {
  const [searchParams] = useSearchParams();
  // URL: /example?param1=value1&param2=value2
  return (
    <div>
      Param1: {searchParams.get('param1')}, Param2: {searchParams.get('param2')}
    </div>
  );
}

// v4/v5: read location.search with URLSearchParams (or the qs library)
export function ExampleV5({ location }) {
  const params = new URLSearchParams(location.search);
  return <div>Query Parameter Value: {params.get('paramName')}</div>;
}
```

## 14. ReactDOM and server-side rendering

### React vs ReactDOM

React is split into packages:

- **`react`**: platform-independent core: components, elements, hooks, reconciliation logic
- **`react-dom`**: renders React components into the **browser DOM** (and to HTML on the server through `react-dom/server`)

The separation lets the same core work with other renderers, such as React Native (mobile) or react-three-fiber (3D).

### Main `react-dom` APIs

- `createRoot(container).render(<App />)` (`react-dom/client`): render an app (React 18+; replaces `ReactDOM.render`)
- `hydrateRoot(container, <App />)`: attach React to HTML that was rendered on the server (replaces `ReactDOM.hydrate`)
- `createPortal(children, domNode)`: render into a different part of the DOM
- `flushSync(fn)`: force synchronous updates (rarely needed)
- `findDOMNode`: legacy, deprecated and removed in React 19; use refs instead

### Server-side rendering (SSR)

1. The client requests a page.
2. The server (for example Express) receives the request.
3. React renders the components to an HTML string (`renderToString`, or streaming with `renderToPipeableStream`).
4. The server inserts the HTML into a page template and sends it.
5. The browser shows the HTML immediately (fast first paint, good for SEO).
6. The JavaScript bundle loads and React **hydrates** the HTML, attaching event handlers to make it interactive.
7. Further navigation happens on the client.

Frameworks such as Next.js and Remix provide SSR out of the box.

## 15. Internationalisation with React Intl

React Intl (part of FormatJS) adds internationalisation (i18n) and localisation (l10n) to React apps.

**Main features**

- Formatting of dates, times, numbers, currencies and percentages per locale
- Pluralisation and relative time ("3 days ago")
- Translated messages with placeholders, using the ICU message syntax
- Locale provided through `<IntlProvider>`, easy locale switching
- Both components and a hook / HOC API

### Two ways of formatting

1. **Declarative**: components in JSX: `<FormattedMessage>`, `<FormattedNumber>`, `<FormattedDate>`, `<FormattedTime>`, `<FormattedRelativeTime>`.
2. **Programmatic**: the `useIntl()` hook (or the `injectIntl` HOC) returns an `intl` object with `formatMessage`, `formatNumber`, `formatDate`, `formatTime`, `formatRelativeTime`.

### `FormattedMessage` as a placeholder

Attributes such as `placeholder`, `alt`, `title` and `aria-label` need a plain **string**, but `<FormattedMessage>` renders a React element. Use `intl.formatMessage` instead:

```jsx
import { useIntl } from 'react-intl';

export function SearchBox() {
  const intl = useIntl();
  return <input placeholder={intl.formatMessage({ id: 'search.placeholder', defaultMessage: 'Search...' })} />;
}
```

### Getting the current locale

Useful to load locale-specific resources, adjust the UI, or show the locale for debugging.

```jsx
import { IntlProvider, useIntl } from 'react-intl';

const messages = {
  en: { welcome: 'Welcome!' },
  fr: { welcome: 'Bienvenue !' },
};

function CurrentLocale() {
  const intl = useIntl();
  return <p>Current Locale: {intl.locale}</p>;
}

export default function App() {
  const locale = 'en';
  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      <h1>{messages[locale].welcome}</h1>
      <CurrentLocale />
    </IntlProvider>
  );
}
```

### Formatting dates

```jsx
import { IntlProvider, FormattedDate, useIntl } from 'react-intl';

// declarative
export function DeclarativeDate() {
  return (
    <IntlProvider locale="en">
      <p>
        Today's date: <FormattedDate value={new Date()} year="numeric" month="long" day="2-digit" />
      </p>
    </IntlProvider>
  );
}

// programmatic (must be rendered inside an IntlProvider)
export function ProgrammaticDate() {
  const intl = useIntl();
  const formatted = intl.formatDate(new Date(), { year: 'numeric', month: 'long', day: '2-digit' });
  return <p>Today's date: {formatted}</p>;
}
```

## 16. Testing

### Shallow rendering

Shallow rendering renders a component **one level deep**: child components are not rendered. It isolates the component under test, is fast, and avoids side effects from children, but it can miss problems that only appear when the full tree is rendered. It comes from **Enzyme** (`shallow`) or `react-test-renderer/shallow`; React Testing Library deliberately does not support it and encourages testing the full rendered output the way a user sees it.

```jsx
import { shallow } from 'enzyme';
import MyComponent from './MyComponent';

describe('<MyComponent />', () => {
  it('renders without crashing', () => {
    const wrapper = shallow(<MyComponent />);
    expect(wrapper.exists()).toBe(true);
  });
});
```

### `react-test-renderer`

Renders components to plain JavaScript objects instead of the DOM, mainly for **snapshot testing**: save the rendered tree and fail the test when it changes unexpectedly. It needs no browser or DOM, so it is fast. It is deprecated as of React 19; React Testing Library is the recommended replacement.

```jsx
import TestRenderer from 'react-test-renderer';
import Link from './Link';

it('renders correctly', () => {
  const tree = TestRenderer.create(<Link page="https://example.com">Example</Link>).toJSON();
  expect(tree).toMatchSnapshot();
});
```

### `ReactTestUtils`

`react-dom/test-utils` offered helpers to render components into a detached DOM node and simulate events (`renderIntoDocument`, `Simulate.click`, `act`). It is legacy: `act` now lives in `react`, and the rest was removed in React 19 in favour of React Testing Library.

```jsx
// React Testing Library equivalent of simulating a click
import { render, screen, fireEvent } from '@testing-library/react';
import MyButton from './MyButton';

it('handles a click', () => {
  render(<MyButton />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText('Clicked!')).toBeInTheDocument();
});
```

## 17. Ecosystem and general questions

### Advantages of React

- Fast UI updates thanks to the virtual DOM and reconciliation
- Reusable components and a large ecosystem
- JSX is easy to read and write
- One-way data flow makes data changes predictable
- Client-side and server-side rendering (Next.js)
- The same concepts carry over to mobile apps with React Native

### Disadvantages of React

- It is a library, not a full framework: routing, data fetching and state management need extra libraries and decisions
- JSX and the build tooling add a learning curve
- Many small components and boilerplate in large apps
- The ecosystem changes quickly, so best practices change too

### React vs Angular

| | React | Angular |
| --- | --- | --- |
| Type | UI library | Full framework (router, HTTP client, forms, DI included) |
| Made by | Meta (Facebook) | Google |
| Language | JavaScript (or TypeScript) with JSX | TypeScript with HTML templates |
| Data binding | One-way | Two-way binding available (`[(ngModel)]`) |
| DOM updates | Virtual DOM diffing | Change detection updating the real DOM |
| Learning curve | Smaller core, more choices to make | Larger, more opinionated |

### Common project structure

```text
src/
  assets/      images, fonts
  components/  reusable UI components (Button, Modal)
  pages/       page-level components (Home, About, Login)
  context/     global state (AuthContext, ThemeContext)
  hooks/       custom hooks
  services/    API calls and external services (Firebase, REST)
  routes/      route definitions
  styles/      global CSS
  utils/       helper functions
```

### Animation libraries

- **Framer Motion**: simple and advanced declarative animations
- **React Spring**: physics-based, natural-feeling animations
- **React Transition Group**: simple enter/exit transitions
- **GSAP**: complex, high-performance timeline animations
- **Lottie (lottie-react)**: plays designer-made After Effects animations
- **Three.js / react-three-fiber**: 3D graphics and animation

### React-specific linting

- **eslint-plugin-react**: React-specific rules (JSX usage, keys, prop types)
- **eslint-plugin-react-hooks**: enforces the rules of hooks and checks effect dependencies
- **eslint-config-airbnb**: a strict shared style guide including React rules
- **Prettier** (with `eslint-config-prettier`): formatting, without conflicting lint rules
