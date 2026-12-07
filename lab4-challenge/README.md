# Final Challenge — Assignment Tracker

## What it does
Tracks assignments with a title, course, due date, and done checkbox. It loads initial data from `public/assignments.json`, supports adding and deleting assignments, marking assignments done, searching, filtering to pending assignments, and counting overdue assignments.

## Run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Component tree
```text
App
├── AssignmentList
│   └── assignment rows
└── AssignmentForm
```

## State location
- `assignments` lives in App because the list, summary, filters, and event handlers all need it.
- `loading` and `error` live in App because they describe the initial data request and control the page display.
- `query` lives in App because it determines which assignments AssignmentList receives.
- `pendingOnly` lives in App because it controls the list filter.
- Form field values and the form error live in AssignmentForm because they are temporary form details.

## React concepts used
- State is updated immutably with `map`, `filter`, and spread.
- The visible list and overdue count are computed from assignments; they are not duplicated in state.
- The form is controlled and uses `onSubmit` with validation.
- Data is loaded with `fetch` inside `useEffect`, with loading, error, and empty states.
- The fetch effect uses an ignore flag in cleanup to prevent stale updates after unmount.
- `StrictMode` remains enabled.
