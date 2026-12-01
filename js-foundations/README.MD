# Week 9 — JavaScript Project Estimator

This is my Week 9 project for EE Academy. I built a basic estimator that calculates the cost of a website project based on the work involved and the estimated hours.

## How to Run It

1. Open the `js-foundations` folder in VS Code.
2. Open the terminal.
3. Run `node scripts/estimator.js`.

You'll need Node.js installed.

## How It Works

The estimator goes through a list of work items, converts the hours into numbers, and adds them together.

It then multiplies the total hours by the $25 hourly rate.

Projects with 8 hours or less are classified as Standard. Anything over 8 hours is flagged as a larger project that needs review.

## Input Validation

The estimator checks for blank entries, nonnumeric values, zero hours, and negative hours.

If something is invalid, it stops the calculation and displays an error instead of giving an incorrect estimate.

## Testing

I tested eight different scenarios, including valid and invalid inputs and both sides of the project-size threshold.

All eight tests passed.

The expected and actual results, loop trace, and debugging notes are in `checks.md`.

## Known Limitations

The work items and hourly rate are currently entered directly in the JavaScript file. There's no form or user interface yet.

This is a basic estimator for practicing JavaScript, not a complete quoting system.

---

# Week 10 — Functions and Collections

## Project Overview

For Week 10, I built a task-data toolkit using JavaScript functions and arrays. I used Elsa's daily tasks as my examples.

The toolkit can add, find, remove, complete, and summarize tasks without changing the original data.

## Function Contracts

- addTask(taskList, newTask): Takes an array and a task object. Returns a new array containing the added task.
- findTask(taskList, id): Finds a task by its ID. Returns the matching task or undefined if it doesn't exist.
- removeTask(taskList, id): Returns a new array without the matching task. A missing ID leaves the values unchanged.
- completeTask(taskList, id): Returns a new array with the matching task marked complete. The original task remains unchanged.
- summarizeTasks(taskList): Returns the number of completed and incomplete tasks as an object.
- filterTasks(taskList): Returns a new array containing only incomplete tasks.

Empty arrays are supported. Task IDs remain unchanged when tasks are completed.

## How to Run the Checks

Open the js-foundations folder in VS Code.

Run:

node tests/task-checks.js

The script runs nine checks and displays the results in the terminal.

## Testing Results

All nine checks passed:

1. Add a task
2. Find an existing task
3. Handle a missing ID
4. Remove a task
5. Complete a task
6. Verify the original data remains unchanged
7. Handle an empty collection
8. Summarize completed and incomplete tasks
9. Filter incomplete tasks.

Final result: 9/9 passed.

## Debugging Exercise

I deliberately introduced a mutation bug by changing the original task inside completeTask().

Two checks failed:
- Original unchanged
- Summarize tasks

After restoring the function to return a copied task object, all eight checks passed again.

This showed how changing the original data can affect other functions that rely on it.

## Known Limitations

The tasks are currently stored directly in JavaScript. There is no form, database, or persistent storage.

The toolkit assumes task IDs are unique and that the input data has the expected structure.

## Reflection

I found working with functions and collections challenging, especially keeping track of what each function returns.

The debugging exercise helped because I could actually see how one mistake affected multiple results.

This project is still a learning exercise, but the task functions now work independently of the website.

**Week 10 commit:** `6dee254`

## Week 11 – Lesson 1: Events and DOM Interaction

This week I added an interactive task manager to my existing Malamute website using the functions from Week 10.

### What I Added

- Add, complete, remove and filter tasks.
- Validation for empty inputs.
- Error and success messages.
- Completed and incomplete task counts.
- Keyboard navigation.
- Empty-state messages.

### Testing

| Action | Expected | Observed | Result |
|---|---|---|---|
| Add task | Task appears | Task displayed | PASS |
| Empty input | Validation message | Message displayed | PASS |
| Whitespace input | Rejected | Message displayed | PASS |
| Complete task | Title crossed out | Title crossed out | PASS |
| Remove task | Task disappears | Task removed | PASS |
| Filter incomplete | Completed tasks hidden | Hidden | PASS |
| Filter all | All tasks displayed | Displayed | PASS |
| Empty list | Empty-state message | Message displayed | PASS |
| Keyboard navigation | Visible focus | Focus maintained | PASS |

### Debugging

I intentionally created a duplicate event listener bug. Clicking Add Task once triggered three callbacks.

Moving the event listener outside the render function fixed the issue.

I also ran into an issue where the filter wasn't working. Saving the file and forcing a browser refresh resolved it.

The scratch file was deleted and the working application was restored.

## Week 11 – Lesson 2: Safe Rendering and Local Persistence

I added localStorage to Elsa's task manager so tasks aren't lost when the page is refreshed.

### What I Added

- Save and restore tasks.
- Validate stored data before loading it.
- Handle corrupted or missing storage.
- Display warnings when data can't be saved or loaded.

### Testing

| Action | Expected | Observed | Result |
|---|---|---|---|
| HTML in task title | Plain text | Plain text displayed | PASS |
| Refresh page | Tasks remain | Tasks restored | PASS |
| Refresh completed task | Remains completed | Status preserved | PASS |
| Remove and refresh | Task stays removed | Task removed | PASS |
| Malformed JSON | Recovery warning | Warning displayed | PASS |
| Incorrect data structure | Rejected | Warning displayed | PASS |
| Invalid task record | Rejected | Warning displayed | PASS |
| Missing storage | Empty list | Empty list displayed | PASS |
| Restore normal storage | Tasks save again | Saving restored | PASS |

### Debugging

I intentionally used innerHTML to demonstrate unsafe rendering. The HTML tags were interpreted instead of displayed as text.

Switching to textContent fixed the issue.

I also learned that localStorage is specific to the browser and origin. It doesn't share data between computers.

The scratch file was deleted and the working application was restored.

## Week 11 – Application Clinic

I built a treat counter for Elsa to test how JavaScript handles mouse and keyboard interactions.

### Testing

| Action | Expected | Observed | Result |
|---|---|---|---|
| Click nested span | Increase by 1 | Increased by 1 | PASS |
| Click button padding | Increase by 1 | Increased by 1 | PASS |
| Press Enter | Increase by 1 | Increased by 1 | PASS |
| Press Space | Increase by 1 | Increased by 1 | PASS |
| Repeat interactions | No duplicate increments | One increment per action | PASS |

### What I Learned

The target is where the click happens, while currentTarget is the element that has the event listener. Clicking the text inside the button still triggers the same listener.

Using a native button also means I don't need separate keyboard event handlers.

## Week 11 - Studio and Assignment

I extended Elsa's task planner with a Clear completed action
that removes completed tasks without removing incomplete ones.

### Final Testing

| Action | Expected | Observed | Result |
|---|---|---|---|
| Clear completed | Incomplete tasks remain | Only incomplete tasks remained | PASS |
| Refresh after clearing | Removed tasks stay removed | Tasks did not return | PASS |
| Simulated storage write failure | Warning displayed | Warning displayed and planner remained usable | PASS |
| Refresh after failed save | Unsaved task disappears | Unsaved task disappeared | PASS |
| Week 10 regression checks | All nine pass | 9/9 passed | PASS |
| Vite production build | Successful build | No build errors | PASS |

### Data Flow

User interaction triggers an event listener. The input is
validated, the task functions update the state, storage is
updated, and the interface is rendered again.

### Known Limitations

Tasks are stored locally in the current browser and origin,
not in a shared account database. Changes cannot be saved
when browser storage is unavailable.

## Week 12 – Lesson 1: Waiting Without Freezing the Page

### Implementation

Added a Malamute Resource Library to the Care page using
fetch, promises, async/await, and try/catch.

### Data Contract

The resource data must be an array of objects containing:

- `title`: A non-empty string.
- `url`: A valid HTTP or HTTPS URL.

Invalid HTTP responses, malformed JSON, and invalid resource
records are rejected before rendering.

### Features

- Loading, success, empty, and error messages.
- Resource filtering.
- Retry after a failed request.
- Clearly labeled local backup resources.
- Safe DOM rendering.
- Accessible status announcements.
- Vite base-aware resource paths.

### Verification

| Action | Expected | Observed | Result |
|---|---|---|---|
| Load valid JSON | 3 resources | 3 resources | Pass |
| Filter Alaskan | 2 matches | 2 matches | Pass |
| Filter Pet | 1 match | 1 match | Pass |
| Filter banana | No matches | No matches | Pass |
| Clear filter | 3 resources | 3 resources | Pass |
| Rename JSON file | Error message | Error message | Pass |
| Restore JSON and retry | Resources return | Resources returned | Pass |
| Empty array | No resources found | No resources found | Pass |
| Malformed JSON | Error message | Error message | Pass |
| Invalid URL type | Error message | Error message | Pass |
| Unsafe URL protocol | Error message | Error message | Pass |
| Select backup resources | 2 labeled backup resources | 2 backup resources | Pass |
| Retry after fallback | Original resources return | Original resources returned | Pass |

### Additional Checks

- Debugging challenge: Passed.
- Week 10 regression checks: 9/9 passed.
- Production build: Passed.

### Commands

- Development: `npm.cmd run dev`
- Regression checks: `node tests/task-checks.js`
- Production build: `npm.cmd run build`

### Reflection

A completed fetch request does not necessarily mean it was
successful. Checking the HTTP status and validating the data
before rendering prevents invalid responses from being treated
as successful results. An empty response is different from
a failed request.

## Week 12 – Lesson 2: Design All Four States

### Implementation
- Added AbortController to cancel previous requests.
- Added request ownership checks to prevent stale updates.
- Implemented loading, success, empty and error displays.
- Preserved search input when retrying.
- Restored retry controls after request completion.
- Added request cancellation when navigating away.

### Testing
- [x] Multiple requests
- [x] Rapid input and request cancellation
- [x] Offline error handling
- [x] Retry after reconnecting
- [x] Search input preserved
- [x] Navigation away and back
- [x] Empty search results
- [x] Singular and plural resource messages
- [x] Stale-response protection demonstration
- [x] Finally block debugging exercise

### Reflection
Cancelling a request is only part of the solution.
Checking which request owns the current state prevents
older responses from overwriting newer results.

Stale-response ordering was demonstrated separately
using controlled promises in the browser console.

## Week 12 – Application Clinic: Remote Data States

### Fixture Testing

| Input / Action | Expected | Observed | Result |
|---|---|---|---|
| resources.json | Three resources | Three resources displayed | Pass |
| empty.json | Empty state | No resources found | Pass |
| malformed.json | Parsing failure | Error and retry displayed | Pass |
| invalid-shape.json | Reject non-array | Error and retry displayed | Pass |
| invalid-record.json | Reject invalid URL type | Error and retry displayed | Pass |
| missing.json | Request failure | Error and retry displayed | Pass |
| 3G throttling | Loading indicator | Loading message displayed | Pass |
| Rapidly change Alaskan to Pet | Cancel obsolete requests | Earlier requests cancelled; Pet displayed | Pass |

### Fixture Usage

Use the fixture query parameter on care.html to select
a controlled response without editing the original data.

The malformed JSON fixture is intentionally invalid.

### Reflection

Fixtures make it possible to reproduce different outcomes
without relying on random network failures.

An AbortController cancels obsolete requests, while
request ownership checks prevent stale responses from
overwriting the current display.

Cancellation was verified in the application.
Out-of-order response handling was demonstrated separately
using controlled promises in Lesson 2.

## Week 12 – Final Assignment Verification

### Controlled Out-of-Order Request Test

- Action: Started an Alaskan request followed by a Pet
  request using controlled fetch responses.
- Expected: The Pet result remains visible even when
  the older Alaskan request finishes afterward.
- Observed: Pet Health and Care remained displayed
  after both requests completed.
- Result: Pass.

This test deliberately bypassed normal request
cancellation to independently verify request ownership
protection in the actual application.

The original fetch function was restored afterward.
No permanent test code was added to the application.
No repair was required.