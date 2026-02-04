# Modern React Scientific Calculator 🧮

A professional, fully responsive scientific calculator built with **React**, **TypeScript**, and **Vite**. Featuring a stunning **Glassmorphism** UI, smooth animations, and dual-mode functionality (Normal & Scientific).

## 🚀 Features

- **Dual Modes**: Toggle between **Normal** and **Scientific** calculators smoothly.
- **🎨 Theming**: Built-in **Dark / Light Mode** toggle with persistent preferences.
- **✨ Polish**:
    - **Glassmorphism** design with blur effects.
    - **Neon Glow** animations on buttons.
    - **Interactive Feedback**: Buttons highlight when typing on the keyboard.
- **⌨️ Full Keyboard Support**:
    - Type naturally with your keyboard.
    - Supports Numpad and Action keys (Enter -> =, Esc -> Clear, Backspace -> Delete).
- **📱 Responsive**: Fully optimized for Desktop, Tablet, and Mobile devices.

## 🛠️ Technologies Used

- **React 19** (Functional Components, Hooks: `useState`, `useEffect`, `useCallback`)
- **TypeScript** (Type safety for props and events)
- **Vite** (Lightning fast build tool)
- **CSS3 Variables & Animations** (No external UI libraries)

## 📦 How to Run Locally

1. **Clone the repository** (or download source):
   ```bash
   git clone <repository-url>
   cd react-scientific-calculator
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Visit `http://localhost:5173` (or the port shown in terminal).

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `0-9` | Type Numbers |
| `+ - * /` | Operators |
| `Enter` | Calculate Result (=) |
| `Backspace` | Delete Last Digit (DEL) |
| `Escape` | Clear All (C) |
| `. ` | Decimal Point |
| `( )` | Brackets (scientific mode) |

## 👨‍💻 Project Structure

```
src/
├── components/
│   ├── Calculator.tsx  # Main Logic & State
│   ├── Display.tsx     # Output Screen
│   ├── Button.tsx      # Reusable Button with Highlight Logic
├── App.tsx             # Theme Wrapper
├── index.css           # Global Styles & Theming
└── main.tsx            # Entry Point
```

---
*Built as a showcase of modern React development practices.*
