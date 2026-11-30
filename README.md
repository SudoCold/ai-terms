# AI Terms

A modern, offline Windows desktop glossary with **200 concepts**, organized into four subjects. Built with Electron, React, and Vite.

[**Download AI Terms 1.0.0 for Windows**](https://github.com/SudoCold/ai-terms/releases/download/v1.0.0/AI-Terms-1.0.0-Windows.exe)

Download the executable and double-click it. This is a portable Windows x64 app; no installer, account, API key, internet connection, or Node.js installation is needed. The first launch may take a moment while the bundled runtime extracts. The executable is unsigned.

![AI Terms library](docs/screenshots/library.png)

![A definition page](docs/screenshots/definition.png)

## Subjects

- Artificial Intelligence Fundamentals — 50 terms
- Machine Learning — 50 terms
- Deep Learning and Neural Networks — 50 terms
- Modern AI and LLM Terminology — 50 terms

Each definition is two short sentences, written as original introductory prose. Select a term to open its own definition page.

## Learning features

- **Random 10:** starts empty. Click **Shuffle 10 terms** to choose up to ten distinct terms you have never opened since your last reset. Opening a definition, returning to the list, switching pages, and restarting the app preserve the current set and its order.
- The set changes only when you click **Shuffle 10 terms**. If fewer than ten unopened terms remain, the button chooses those remaining terms. If all are opened, reset progress to make them available again, then click shuffle to choose a new set.
- **Opened terms:** blue backgrounds, accent borders, and checkmarks identify definitions you have opened. Markers persist across restarts.
- **Reset clicked terms:** clears opened markers globally while preserving bookmarks, history, and the current study set. Resetting does not shuffle.
- Search by name or abbreviation, filter by subject or first letter, and sort A–Z or Z–A.
- Save bookmarks and return to your last 50 viewed terms.
- A daily term, random single-term discovery, Ctrl+K search, keyboard navigation, visible focus states, and reduced-motion support.

![A shuffled study set](docs/screenshots/random-ten.png)

Progress is saved locally under Electron's user-data directory, normally `%APPDATA%/AI Terms`. It is independent of the original Terms app's progress. Moving the executable does not copy progress to another computer. Ordinary use makes no network requests.

## Development

Requires Node.js 22.12 or later and Windows for the desktop executable.

```powershell
npm ci
npm run setup
npm run desktop
```

`npm run dev` serves the interface at `http://127.0.0.1:5173`. `npm start` launches the last production build in Electron.

```powershell
npm test
npm run build
npm run test:desktop
npm run test:learning
npm run package
node scripts/smoke-portable.mjs
```

Packaging writes `release/AI-Terms-1.0.0-Windows.exe` and `release/win-unpacked/AI Terms.exe`. Tests use separate profiles under `.cache/`, leaving ordinary user progress untouched. Test screenshots go into `test-results/`.

The glossary lives in `src/data/terms.js`. IDs derive from term names; preserve existing names/IDs if future releases should retain progress. Unit tests verify content integrity, concise definitions, search behavior, storage handling, and shuffle exhaustion. Desktop tests exercise actual Electron windows, responsive layouts, and progress persistence.

The desktop shell uses context isolation, sandboxed renderers, disabled renderer Node.js integration, a restrictive content security policy, blocked external navigation, and denied permission requests.

## Credits and references

Adapted from the owner's [Terms project](https://github.com/SudoCold/terms), with a new interface, neural-network icon, and independent AI glossary. The icon is generated locally from geometric shapes by `scripts/create-icon.mjs`.

Definitions are original educational summaries. References consulted to verify selected concepts include [Google's machine-learning glossary](https://developers.google.com/machine-learning/glossary), [PyTorch's automatic differentiation tutorial](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html), [Hugging Face's LLM course](https://huggingface.co/learn/llm-course/chapter1/1), [generation documentation](https://huggingface.co/docs/transformers/main_classes/text_generation), the [Transformer paper](https://arxiv.org/abs/1706.03762), and the [Direct Preference Optimization paper](https://arxiv.org/abs/2305.18290).
