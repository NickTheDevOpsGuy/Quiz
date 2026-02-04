📘 Quiz App

![License](https://img.shields.io/github/license/NickTheDevOpsGuy/React)
![Contributors](https://img.shields.io/github/contributors/NickTheDevOpsGuy/React)
![Last Commit](https://img.shields.io/github/last-commit/NickTheDevOpsGuy/React)
![Stars](https://img.shields.io/github/stars/NickTheDevOpsGuy/React?style=social)

---

## About ⚡

A lightweight, interactive multiple-choice quiz built with React + TypeScript and styled with Tailwind CSS.
Includes a progress bar, score calculation, and a results review screen.

## ✨ Features

- 🎯 Multiple choice questions with instant answer capture
- 📊 Progress bar showing current question and percentage complete
- 📝 End-of-quiz results screen with score and per-question feedback
- 🔄 Restart quiz with one click
- ⚡ Built with Vite + React + TypeScript + Tailwind

---

## 🖼 Preview

### Main App

![Quiz App Questions](./Screenshots/questions.png)

### Results

![Results Page](./Screenshots/results.png)

---

## 🛠 Tech Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

---

## 🚀 Getting Started

1. 📥 Clone repo

```bash
git clone https://github.com/your-username/React.git
```

2. 📂 Enter folder

```bash
cd App/Quiz
```

3. 📦 Install dependencies

```bash
npm install
```

4. 🚀 Start dev server

```bash
npm run dev
```

5.  👉 In your browser, visit [http://localhost:5173](http://localhost:5173)

## 📂 Project Structure

<details>
<summary>📁 Click to expand project file structure</summary>

```plaintext
nicholas.clark:~/git/git-personal/React/Apps/HighFive (feature/quizApp) $ fileTree
.
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── Screenshots
│   ├── app.png
│   ├── confetti.png
│   └── filter.png
├── src
│   ├── app
│   │   ├── assets
│   │   │   └── highfive.svg
│   │   ├── components
│   │   │   ├── FilterBar.tsx
│   │   │   ├── WinForm.tsx
│   │   │   ├── WinItem.tsx
│   │   │   └── WinList.tsx
│   │   ├── HighFiveApp.tsx
│   │   ├── hooks
│   │   │   └── useWins.ts
│   │   ├── lib
│   │   │   ├── confetti.ts
│   │   │   ├── copy.ts
│   │   │   └── date.ts
│   │   ├── main.tsx
│   │   ├── styles
│   │   │   └── global.css
│   │   └── types
│   │       └── types.ts
│   └── tests
│       └── App.text.jsx
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

</details>

---

## 🧑‍💻 Usage

1. Add questions in src/data/questions.ts following the QuestionItem type.
2. Start the dev server → answer through the quiz.
3. Review your score and answers on the results screen.

---

## 📌 Roadmap

- Shuffle question order
- Add timers per question
- Store results in localStorage
- Accessibility audit

---

## Acknowledgements ❤️

Quiz App is a small learning project, built to sharpen my React + TypeScript skills.  
Every line of code (and every bug wrestled into submission) helps me get a little better.

[![Contributors](https://contrib.rocks/image?repo=NickTheDevOpsGuy/quiz-app)](./CONTRIBUTORS.md)

👉 Meet the [Contributors](./CONTRIBUTORS.md)

---

## 🙋‍♂️ About the Author

Built with 💻 by [Nicholas Clark](https://www.linkedin.com/in/nickdoesdevops)

Follow the journey: #NickDoesDevOPS

🧠 #NickDoesDevOps | 🚀 #LearningInPublic | 🔧 #WorldDomination

- GitHub: [NickTheDevOpsGuy](https://github.com/NickTheDevOpsGuy)

## 📄 License

MIT
