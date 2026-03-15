# Code Updation from React v16 --> v19

This is the demo project I forked from [GitHub](https://github.com/Va2/react-todo-list) to make a pacticle use of the tools to know

- What are the challenges faced
- How much of the code is automatically updated to its latest syntax
- How much of the code needs manual efforts

## 1. For updating the packages I made use of package updater tool from npm `npm-check-updates`

This CLI tool helped to update all the packages including the react versions to their latest update in just one command

```sh
ncu -u
```

Output

```
[====================] 6/6 100%

 bootstrap        ^4.3.1  →    ^5.3.8
 lodash         ^4.17.21  →  ^4.17.23
 react           ^16.8.6  →   ^19.2.4
 react-dom       ^16.8.6  →   ^19.2.4
 react-scripts     3.0.1  →     5.0.1
 uuid             ^3.3.2  →   ^13.0.0
```

Before

```js
  "dependencies": {
    "bootstrap": "^4.3.1",
    "lodash": "^4.17.21",
    "react": "^16.8.6",
    "react-dom": "^16.8.6",
    "react-scripts": "3.0.1",
    "uuid": "^3.3.2"
  },
```

After

```js
  "dependencies": {
    "bootstrap": "^5.3.8",
    "lodash": "^4.17.23",
    "react": "^19.2.4",
    "react-dom": "^19.2.4",
    "react-scripts": "5.0.1",
    "uuid": "^13.0.0"
  },
```

## 2. Fixing the entry point to the code (Manual Done)

Before

```js
import ReactDOM from "react-dom";
import "bootstrap/dist/css/bootstrap.css";
import "./index.css";
import App from "./App";

ReactDOM.render(<App />, document.getElementById("root"));
```

After

```js
import ReactDOM from "react-dom";
import "bootstrap/dist/css/bootstrap.css";
import "./index.css";
import App from "./App";
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"));
root.render(<App />);
```

## 3. Updating code components using `reat-codemode` or `grit` CLI

To update the code base from using class based components to Function components

- [React Codemod](https://www.npmjs.com/package/react-codemod) (Official)
- [Grit CLI](https://docs.grit.io/cli/quickstart) (Third-party tool)

| Feature          | React-Codemod          | Grit                         |
| ---------------- | ---------------------- | ---------------------------- |
| Logic Rewriting  | ❌ No                  | ✅ Yes                       |
| State to Hooks   | ❌ No                  | ✅ Yes                       |
| this Removal     | ❌ No                  | ✅ Yes                       |
| Complexity Limit | Low (Bails out easily) | High (Handles complex logic) |

### Observation:

---

I found that `react-codemod` did just _90%_ of the job where as `grit cli` to do _95%-97%_ as `react-codemod` couldn't handle the App.js file having complex logic it just skips that perticular file. However, both the CLI tools were not able to modify the index.js file but, `grit-cli` could have also fixed the entry point `index.js` file using its AI Natural Language migration features

```cli
grit apply "replace ReactDOM.render with createRoot" --ai
```

But still some places like the `App.js` file logic still required manual code changes which for filteredItems logic as provided below

```jsx
// Filter items based on selection
let filteredItems = items;

if (itemsToShow === "todo") {
  filteredItems = items.filter((item) => !item.completed);
} else if (itemsToShow === "done") {
  filteredItems = items.filter((item) => item.completed);
}
```
