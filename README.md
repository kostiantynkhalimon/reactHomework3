# React Homework 3 — Controlled, Uncontrolled компоненти та запит до сервера

## Короткий опис проєкту

Навчальний React-проєкт на базі **Vite**, який демонструє роботу з контрольованими та неконтрольованими формами, а також виконання асинхронного HTTP-запиту під час монтування компонента за допомогою `useEffect`.

### Структура проєкту

```text
reactHomework3/
├── src/
│   ├── components/
│   │   ├── ControlledForm.jsx
│   │   ├── UncontrolledForm.jsx
│   │   └── DataFetcher.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── eslint.config.js
├── vite.config.js
├── package.json
└── README.md
```

### Реалізовані компоненти

- **`ControlledForm`** (`src/components/ControlledForm.jsx`) — контрольована форма (текстове поле, `select`, `checkbox`), стан якої повністю керується через `useState` із валідацією та живим попереднім переглядом.
- **`UncontrolledForm`** (`src/components/UncontrolledForm.jsx`) — неконтрольована форма, яка зчитує значення полів напряму з DOM через `useRef` при відправленні.
- **`DataFetcher`** (`src/components/DataFetcher.jsx`) — виконує асинхронний запит до API JSONPlaceholder у `useEffect` (`async/await` + `AbortController`) і коректно обробляє три стани: завантаження, успішне відображення даних та помилку.

## Інструкції зі встановлення та запуску

1. Клонуйте репозиторій та перейдіть у каталог проєкту:

```bash
git clone <посилання-на-репозиторій>
cd reactHomework3
```

2. Встановіть залежності:

```bash
npm install
```

3. Запустіть проєкт локально:

```bash
npm run dev
```

4. Додаткові команди:

```bash
npm run build   # Збірка для продакшену
npm run preview # Перегляд зібраної версії
npm run lint    # Перевірка коду за допомогою ESLint
```

## Посилання на демо-версію

- **Демо (Vercel / Netlify):**
  https://react-homework3-gamma.vercel.app
