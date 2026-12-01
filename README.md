# AI Terms

A modern, offline Windows desktop glossary with **400 concepts in two separate libraries**, each organized into four subjects. Built with Electron, React, and Vite.

[**Download AI Terms 1.0.2 for Windows**](https://github.com/SudoCold/ai-terms/releases/download/v1.0.2/AI-Terms-1.0.2-Windows.exe)

Download the executable and double-click it. This is a portable Windows x64 app; no installer, account, API key, internet connection, or Node.js installation is needed. The first launch may take a moment while the bundled runtime extracts. The executable is unsigned.

![AI Terms library](docs/screenshots/library.png)

![A definition page](docs/screenshots/definition.png)

## Libraries and subjects

Use the **Set 1 / Set 2** buttons above the page to choose your library. **Set 1** contains the 200 original terms from version 1.0.0. **Set 2** adds 200 different terms. Version 1.0.2 rewrites all 400 definitions in kid-friendly language while keeping their names and IDs. Each library contains:

- Artificial Intelligence Fundamentals — 50 terms
- Machine Learning — 50 terms
- Deep Learning and Neural Networks — 50 terms
- Modern AI and LLM Terminology — 50 terms

Each definition uses two short sentences with simple words and familiar examples, such as recipes, toys, and practice quizzes. Important distinctions and limitations are explained in plain language. Select a term to open its own definition page.

![The separate Set 2 library](docs/screenshots/library-set2.png)

Set 2 expands into probability, logic, decision processes, ensembles, model evaluation, convolution variants, training techniques, attention caches, serving, and retrieval. No term name or ID is shared between the libraries.

## Learning features

- **Independent Random 10:** each library has its own persistent batch and progress. Click **Shuffle 10 terms** to choose up to ten distinct unopened terms from the selected library only. The two libraries' batches cannot overlap. Opening a definition, returning to the list, switching libraries, and restarting preserve both batches and their order.
- The set changes only when you click **Shuffle 10 terms**. If fewer than ten unopened terms remain, the button chooses those remaining terms. If all are opened, reset progress to make them available again, then click shuffle to choose a new set.
- **Opened terms:** blue backgrounds, accent borders, and checkmarks identify definitions you have opened. Markers persist across restarts.
- **Reset clicked terms:** clears opened markers only in the selected library while preserving the other library's progress, all bookmarks, history, and both study batches. Resetting does not shuffle.
- Search by name or abbreviation, filter by subject or first letter, and sort A–Z or Z–A.
- Save bookmarks and return to your last 50 viewed terms in each library.
- A daily term, random single-term discovery, Ctrl+K search, keyboard navigation, visible focus states, and reduced-motion support.

![A shuffled study set](docs/screenshots/random-ten.png)

Progress is saved locally under Electron's user-data directory, normally `%APPDATA%/AI Terms`. It is independent of the original Terms app's progress. Moving the executable does not copy progress to another computer. Ordinary use makes no network requests.

When upgrading from AI Terms 1.0.0, close the earlier app and open the new executable. Existing opened markers, bookmarks, recent history, and the exact Random 10 batch are retained in Set 1. Set 2 begins unopened with no selected random batch; click its shuffle button to select one.

When upgrading from AI Terms 1.0.1, both libraries retain their opened markers, bookmarks, recent history, and exact Random 10 batches. Close the old app and launch version 1.0.2 using the same Windows profile.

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
npm run test:sets
npm run package
node scripts/smoke-portable.mjs
```

Packaging writes `release/AI-Terms-1.0.2-Windows.exe` and `release/win-unpacked/AI Terms.exe`. Tests use separate profiles under `.cache/`, leaving ordinary user progress untouched. Test screenshots go into `test-results/`.

The Set 1 glossary lives in `src/data/terms.js`, with Set 2 in `src/data/set2.js`. IDs derive from term names; preserve existing names/IDs if future releases should retain progress. Tests verify both libraries' term identities against version 1.0.1 digests (allowing definition edits), unique names and IDs, 50 terms per subject in each library, concise definitions, isolated shuffle pools, upgrade migration, independent resets, responsive layouts, and persistence across complete portable-app restarts.

The desktop shell uses context isolation, sandboxed renderers, disabled renderer Node.js integration, a restrictive content security policy, blocked external navigation, and denied permission requests.

## Credits and references

Adapted from the owner's [Terms project](https://github.com/SudoCold/terms), with a new interface, neural-network icon, and independent AI glossary. The icon is generated locally from geometric shapes by `scripts/create-icon.mjs`.

Definitions are original educational summaries. References consulted to verify selected concepts include [Google's machine-learning glossary](https://developers.google.com/machine-learning/glossary), [PyTorch's automatic differentiation tutorial](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html), [Hugging Face's LLM course](https://huggingface.co/learn/llm-course/chapter1/1), [generation documentation](https://huggingface.co/docs/transformers/main_classes/text_generation), the [Transformer paper](https://arxiv.org/abs/1706.03762), and the [Direct Preference Optimization paper](https://arxiv.org/abs/2305.18290).

References consulted for selected Set 2 concepts include scikit-learn's [probability calibration](https://scikit-learn.org/stable/modules/calibration.html) and [ensemble methods](https://scikit-learn.org/stable/modules/ensemble.html), Hugging Face's [cache strategies](https://huggingface.co/docs/transformers/kv_cache) and [inference optimization](https://huggingface.co/docs/transformers/main/en/llm_optims), and the [PagedAttention paper](https://arxiv.org/abs/2309.06180).
