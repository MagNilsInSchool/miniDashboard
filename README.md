# miniDashboard

_Group members: Diliara & Magnus_

A simple mobile first React + TypeScript dashboard for managing tasks, viewing weather, and getting motivational quotes.

---

## 🚀 Setup

1. **Clone the repository:**
    ```sh
    git clone https://github.com/Regnhundar/miniDashboard
    cd miniDashboard
    ```
2. **Install dependencies:**
    ```sh
    npm install
    ```
3. **Run the development server:**
    ```sh
    npm run dev
    ```
    Open [http://localhost:1337](http://localhost:1337) in your browser to see the dashboard in action.
    You can also open the project on any device connected to your wifi by using the ip-adress displayed in your terminal.

---

## 🛠 Features

-   **Task Management:** Add, remove, complete, sort, and edit tasks with ease.
-   **Weather Forecast:** Get the latest weather updates for Karlstad so you can decide on indoor or outdoor tasks.
-   **Motivational Quotes:** Receive quotes to keep you inspired when you do your tasks.

---

## 📚 Technologies Used

-   **React:** A JavaScript library for building user interfaces.
-   **Zustand:** A global state-manager.
-   **TypeScript:** A superset of JavaScript that adds static typing.
-   **Node.js:** A JavaScript runtime built on Chrome's V8 JavaScript engine.
-   **Session Storage:** Saves keys in your browser for semi-persistant data.

---

## 📦 Project Structure

```miniDashboard/
│
├── public/
│   └── assets/
│       └── images/
├── src/
│   ├── api/                # API calls for weather and quotes
│   ├── components/         # Reusable UI components
│   ├── hooks/              # Custom react hooks and logic for task functions.
│   ├── interfaces/         # TypeScript interfaces
│   ├── pages/              # Page components (LandingPage, TaskPage)
│   ├── routes/             # App routing
│   ├── stores/             # Zustand state management
│   ├── utils/              # Utility functions (session storage, etc.)
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── package.json
├── eslint.config.js        # ESLINT configuration
├── tsconfig*.json
├── vite.config.ts
└── index.html
```

## 🤖 AI Usage

### Helped:

-   Created the logotype "Taskig".
-   Helped with creating the documentation for the project.
-   General troubleshooting. Especially useful with typescript errors. An example would be React-specific events.

### Did not help:

-   Node version update. The fixes that AI said would work did not work. In the end human expertise was needed.

---

## 🧹ESLINT

-   Some useEffects had missing dependency in the dependency array. Which triggered warnings.
-   We had a forgotten file with code that was never implemented. This triggered an error. "Declared but not used".
