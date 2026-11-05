# ShopBoard React — Project Guidelines

## 1. Project Goal

ShopBoard is my Day 4 React + TypeScript project.

My main goal is to learn React and understand how the components work together. I prefer simple, readable code that follows the practices covered in our lectures, even if development takes more time.

The lecture slides and assignment requirements are the main reference for this project.

## 2. How Claude Should Work

- Follow my instructions and the lecture requirements.
- Implement the requested task, then explain what changed, where, and why.
- Keep explanations short and in simple Arabic.
- Explain new React or TypeScript concepts when they are introduced.
- Do not add features, libraries, or design changes that I did not request.
- If something outside the requested task needs changing, ask for my approval first.
- Do not rewrite existing business logic unless the task requires it.
- Do not make the project more complicated than necessary.

## 3. Project Structure

Use a module-based structure.

- `src/app/` — Main application and shared state.
- `src/components/` — Shared layout components.
- `src/modules/products/` — Product components, types, API, and filtering or sorting logic.
- `src/modules/cart/` — Cart components, types, logic, and persistence.
- `src/shared/` — Code reused across modules.

Keep related files together and give each file a clear responsibility.

Reuse from Day 3 (Gift Lab), as clarified by the instructor, only:

1. The module-based folder structure, adapted for React.
2. The API client approach: `src/shared/api/client.ts` is the only file that calls `fetch`. Feature `*.api.ts` files call `getJson(path, parse)` and convert API data to the app's own types (`toProduct()`).

Do not copy Gift Lab business logic (occasions, Arabic messages, its cart store). Everything else is written in React and TypeScript for ShopBoard.

## 4. React and TypeScript Rules

- Use React functional components and TypeScript.
- Keep each main component in its own `.tsx` file.
- Define typed Props interfaces for components that receive props.
- Pass data through props and communicate user actions through callbacks.
- Keep shared state in the appropriate parent component.
- Do not mutate props or state directly.
- Use stable IDs for list keys, never array indices.
- Handle loading, error, empty, no-match, and success states.
- Fetch product data from the ShopBoard API (`https://shopboard-api.vercel.app/api/products`) through `getJson()`. Keep `BASE_URL` only in `client.ts`.
- Keep search, filtering, sorting, and cart functionality working.
- Preserve cart data after refreshing the page.
- Do not use `any`, `as` assertions, or non-null assertions.
- Do not introduce React warnings in the browser Console.
- Use React Hooks when needed and follow the patterns taught in the lecture.
- Do not introduce complex patterns unless the lecture requires them or they solve a real problem.

## 5. UI and Design

I want ShopBoard to have a simple, clean, and organized interface.

- Keep the layout easy to understand.
- Use consistent spacing, typography, and colors.
- Make the interface responsive for mobile and desktop.
- Keep navigation and actions clear.
- Avoid unnecessary visual elements or animations.
- Do not change the approved design without asking.
- Use semantic HTML and accessible form controls.

## 6. Testing and Quality

After completing each requested task:

1. Check the implementation against the relevant lecture slides and assignment requirements.
2. Run `npm run typecheck`, `npm run lint`, and `npm run build`.
3. Test the affected features and check the browser Console for React warnings when possible.
4. If a test fails because of the requested task, fix the issue and run the tests again.
5. If an issue is unrelated to the requested task, explain it and ask for my approval before changing anything.
6. Report which tests passed, failed, or could not be performed.
7. Briefly explain what changed, where, and why.

Never claim a test passed unless it was actually executed.

Before committing or pushing to GitHub, show me the changes and test results and wait for my approval.

## 7. Documentation

Maintain only the documentation required for this assignment:

- `README.md` — Current project information, component tree, props, and state ownership.
- `CLAUDE.md` — Project rules and lessons learned.
- `debug-lab-log.md` — Five investigated bugs, including symptoms, component, investigation, cause, and fix.

Keep documentation accurate and consistent with the current code.

Use English for code, filenames, comments, documentation, and Git commit messages.

Do not create unnecessary documentation, backup files, screenshots, or AI planning files.

## 8. Git and GitHub

- Keep the React project in a separate repository from Day 3.
- Do not commit unused starter files, backups, screenshots, prompts, or temporary files.
- Use clear English commit messages.
- After completing a task, run the required checks and explain the changes.
- Show me the files that changed and the test results.
- Ask for my approval before creating a commit or pushing to GitHub.
- After approval, commit the completed work and push it to the React repository.
- Confirm whether the push succeeded.

## 9. Required Project Setup

The project must meet the setup requirements from the Day 4 assignment:

- Use Vite, React, and TypeScript.
- Make sure `npm run build` passes.
- Configure Prettier, Husky, and lint-staged.
- Make sure `npm run lint` passes with zero warnings.
- Keep `vercel-react-best-practices` and `vercel-composition-patterns` inside `.claude/skills` and commit them.
- Remove unused Vite starter files, logos, and demo components.
- Keep the repository clean and ready for review.

Do not claim any requirement is complete without checking it.

## 10. Component Tree

The `README.md` must include an accurate component tree.

- Show `App` at the top.
- Include every React component used in the project.
- Document the props each component receives.
- Explain which component owns each piece of state.
- Make sure the tree matches the actual code.
- Verify the structure using React DevTools when available.

The project must contain at least six reusable components, with typed Props interfaces for components that receive props.

## 11. Lessons Learned

Only add lessons based on real mistakes or problems encountered while developing this project.

Each lesson should explain:

1. What went wrong.
2. Why it happened.
3. What rule will prevent it next time.

The assignment requires at least three React-related rules learned from actual mistakes.

Do not invent problems or lessons just to complete this section.

### Lesson 1 — Verify existing files before reusing them

The project initially did not contain the expected Day 3 TypeScript modules.

**Rule:** Check whether the required files actually exist before claiming they were reused. If they are missing, explain the situation and ask before replacing the required approach.

### Lesson 2 — Check TypeScript configuration

The project was described as using strict TypeScript, but the configuration did not initially enable strict mode.

**Rule:** Check the actual TypeScript configuration instead of assuming that a setting is enabled.

### Lesson 3 — Test the visible interface

Automated checks passed, but a product card had a layout alignment problem.

**Rule:** In addition to automated tests, inspect the actual interface at mobile and desktop sizes to catch visual issues.

### Lessons 4–8 — From the Debug Lab

These come from the five bugs in `debug-lab-log.md`. TypeScript reported none of them.

**Lesson 4 — Missing key.** A list rendered with `.map()` had no `key`, and React printed a Console warning.
**Rule:** Every element returned from `.map()` gets a `key` from the data (`product.id`, or the value itself for a list of unique strings).

**Lesson 5 — A stray `0`.** `{stock && …}` and `{cart.length && …}` rendered `0` on the page when the value was `0`.
**Rule:** The condition before `&&` must be a boolean: `count > 0 && …`, never `count && …`.

**Lesson 6 — State moved to the wrong item.** `key={index}` made a card's saved state move to another product after sorting, because React keeps state by key.
**Rule:** Never use the array index as a key for a list that can be sorted, filtered, or changed. Use a stable ID.

**Lesson 7 — Sorting changed a prop.** `products.sort()` reordered the original array in place, so the "Featured" order was lost.
**Rule:** Never call mutating array methods (`sort`, `reverse`, `push`, `splice`) on props or state. Use `toSorted()`, `map`, `filter`, or a copy.

**Lesson 8 — The screen did not update.** A component changed `item.qty` on its prop and called `setCart(cart)` with the same array, so React skipped the re-render.
**Rule:** Never mutate props or state. Send the ID up through a callback (`onIncrease(id)`), and let the state owner create a new array or object.

## 12. Final Review Before Submission

Before considering the assignment complete:

1. Confirm that the React project builds successfully.
2. Confirm that lint and type checking pass.
3. Verify the API, search, filtering, sorting, and persistent cart.
4. Check loading, error, empty, and no-match states.
5. Verify the component tree in `README.md`.
6. Complete the five-bug `debug-lab-log.md`.
7. Check that the required Vercel skills are installed and committed.
8. Review all changed code and explain anything unclear.
9. Ask for my approval before committing and pushing.
10. After approval, verify the latest commit appears on GitHub.

The goal is not only to finish the assignment. I should be able to explain what each component does, how the components communicate, and why the code was written that way.
