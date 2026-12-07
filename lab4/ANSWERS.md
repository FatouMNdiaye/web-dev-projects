# Lab 4 — Answers

## Exercise 1 — Your First State

**Prediction Part A**

The button stays at 0 after three clicks because changing a normal variable does not make React render again

**Questions**

1. Counter rendered appears only during the initial render because changing a normal variable does not trigger a new render
2. The variable starts again at 0 on each render

**Prediction Part C**

The second counter stays at 0 because each component has its own state

**Questions**

1. If `let count` is outside the function both counters use the same variable but changing it still does not trigger a render
2. React keeps separate state for each component instance

## Exercise 2 — State Is a Snapshot

**Prediction Part A**

After three `setCount(count + 1)` calls the count becomes 1 and the Console prints 0

**Prediction Part C**

After four quick clicks the count is 4 but the delayed callback can set it back to 1

With the updater form the count becomes 5

**Part B**

Using `setCount((c) => c + 1)` three times increases the count by 3

**Questions**

1. The event handler uses the state value from the current render and the setter schedules another render
2. Reset uses a fixed value while increment and toggle can use the previous state
3. The delayed callback uses an old value with `setCount(count + 1)` while the updater form uses the latest state

## Exercise 3 — Objects in State

**Prediction**

The Console value increases twice but the screen may not update because the same object is reused

**Questions**

1. `Object.is` sees the same object reference
2. `course.enrolled++` changes the state object directly

**Fix**

Use a new object when updating the course

```jsx
setCourse((prev) => ({
  ...prev,
  enrolled: prev.enrolled + 1
}))
```

For Drop

```jsx
setCourse((prev) => ({
  ...prev,
  enrolled: Math.max(0, prev.enrolled - 1)
}))
```

## Exercise 4 — Lifting State Up

**Prediction**

CS210 becomes full in its card after two clicks but the App summary does not change

**Questions**

1. There are two values for enrolled students which can become different
2. The state should be in App because both App and CourseCard need the updated value
3. Data goes from App to CourseList to CourseCard through props and events go back through `onEnrol`
4. The check belongs in the handler to protect the data even if the button is bypassed

## Exercise 5 — Arrays in State

**Prediction Part B**

Sorting the original array may not update the screen because the same array reference is used

**Prediction Part C**

With `key={index}` React can reuse the wrong component when the list changes

With `key={course.id}` each course keeps its identity

**Part A**

Drop uses `map` to update a course and Remove uses `filter` to remove it

**Questions**

1. `sort()` changes the original array and `setCourses(courses)` uses the same reference
2. Sort a copy of the array

```jsx
setCourses((prev) =>
  [...prev].sort((a, b) =>
    (a.seats - a.enrolled) - (b.seats - b.enrolled)
  )
)
```

3. `course.id` stays the same when the list changes while an index can change

## Exercise 6 — State or Computed

**Prediction**

After dropping a student the full course count can become incorrect because `fullCount` was not updated

**Questions**

1. The problem is that two state values represent information that should come from the same source
2. Remove `fullCount` from state and calculate it from `courses`

**Part B**

- Courses in App — state because the list can change
- Course received by CourseCard — prop because App passes it to the child
- Number of full courses — computed from courses
- Total free seats — computed from seats and enrolled
- Search text — state because the user changes it
- Matching courses — computed from courses and search text
- Maximum courses per student — constant because it is fixed at 6
- Add course form visibility — state because the user can show or hide it

## Exercise 7 — Controlled Inputs

**Prediction Part A**

The field cannot be edited because it has a value but no `onChange`

**Part A**

React controls the input value through state and `onChange` updates that state when the user types

**Part B Questions**

1. `visible` is computed from courses query and onlyOpen
2. The list is recalculated when the state changes so it does not become outdated
3. Sort a copy of the visible list and keep the original courses array unchanged

## Exercise 8 — A Controlled Form

**Prediction Part