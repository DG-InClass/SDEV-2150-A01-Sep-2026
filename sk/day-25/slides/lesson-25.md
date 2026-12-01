---
marp: true
theme: default
size: 16:9
paginate: true
title: "SDEV-2150 Lesson 25: State Management Strategies"
description: "Choosing where state belongs in the NAIT resources application."
author: Dan Gilleland
footer: "SDEV-2150 · Lesson 25"
style: |
  section {
    font-family: 'Segoe UI', Arial, sans-serif;
    font-size: 28px;
    line-height: 1.35;
    color: #203247;
    background: #ffffff;
    padding: 54px 68px;
  }
  h1, h2 { color: #123b5d; }
  h1 { font-size: 54px; }
  h2 { font-size: 40px; }
  h3 { font-size: 30px; }
  strong { color: #006c83; }
  a { color: #006c83; }
  pre { font-size: 23px; line-height: 1.35; }
  table { font-size: 25px; width: 100%; }
  th { background: #edf4f8; }
  blockquote { color: #203247; border-left-color: #00849b; }
  footer, section::after { font-size: 17px; color: #5b6b7a; }
  section.lead { background: #123b5d; color: #ffffff; }
  section.lead h1, section.lead h2, section.lead strong {
    color: #ffffff;
  }
  section.lead footer, section.lead::after { color: #c6dbe8; }
---

<!-- _class: lead -->
<!-- _paginate: false -->

# State Management Strategies

## SDEV-2150 · Lesson 25

Where should this state live?

<!--
Primary lesson: http://localhost:4321/sdev-2150/lessons/25/
Published course URL: https://dg-inclass.github.io/sdev-2150/lessons/25/
Use the NAIT resources application throughout the discussion.
-->

---

## What we'll be able to explain

- Classify local UI, shared client, server, and routing state.
- Choose a state owner and explain the choice.
- Recognize duplicated data and unnecessary Context.
- Audit our resources app and propose a focused refactor.

**Lecture:** build a decision framework.\
**Activity:** apply it together.\
**Practice:** justify our own decisions.

<!--
Source: Lesson 25, Lesson focus, Phases 1–8, and Student Exercise.
-->

---

<!-- _class: lead -->

# Lecture

We've used `useState`, Context, React Router, and TanStack Query.

Let's decide which responsibility belongs to each tool.

<!--
Connection: Context in Lesson 23 and server state in Lesson 24.
Ask students for one example they remember before introducing the categories.
-->

---

## Local UI state

The browser owns a value for a particular interaction.

```jsx
const [virtualOnly, setVirtualOnly] = useState(false);
```

- The user chooses whether to show virtual resources.
- `ResourceDirectoryPage` owns the choice.
- It passes the value and a callback to child components.

**Local to a page can still mean shared with its children.**

<!--
Source: starter frontend/src/pages/ResourceDirectoryPage.jsx.
Source: https://react.dev/learn/sharing-state-between-components
The current page also owns searchTerm, selectedCategories, and openNowOnly.
-->

---

## Shared client state

Several parts of the interface need the same UI preference.

**Example:** the theme used throughout the application.

- `ThemeProvider` stores `theme` with `useState`.
- Context makes the value and `toggleTheme` available below it.
- Nearby components can often share state through props.

Context distributes a value. The provider still needs an owner for it.

<!--
Sources: starter frontend/src/context/ThemeProvider.jsx and src/main.jsx.
https://react.dev/learn/passing-data-deeply-with-context
Do not suggest that every value used by two components needs Context.
-->

---

## Server state

The API owns the saved data. Our browser holds a copy.

**Examples:** the resource list and saved resource details.

- Another user could change the data.
- A request can be pending or fail.
- Our copy can become out of date.

In the Query-based design, **TanStack Query** manages the cache and request status.

<!--
Source: Lesson 25, Phase 1 and Phase 6.
https://tanstack.com/query/latest/docs/framework/react/guides/queries
The checked-in starter still uses Router loaders. The Activity makes this distinction explicit.
-->

---

## Routing state

The URL identifies the view we are visiting.

```text
/admin/42
```

- React Router matches `admin/:resourceId`.
- `resourceId` identifies the resource being edited.
- The resource's title and summary still come from the API.

A URL can preserve a selection across refresh, Back, and shared links.

<!--
Source: starter frontend/src/router.js, admin/:resourceId route and adminLoader.
https://reactrouter.com/start/data/routing
42 is an illustrative ID, not a guaranteed record in the starter.
Separate the identity in the URL from the server record it identifies.
-->

---

## Derived values

Some values can be calculated from state we already have.

```jsx
const visibleResources = resources.filter(
  resource => !virtualOnly || resource.virtual
);
```

We store the resources and the filter choice.\
We calculate the visible list during rendering.

**No second state variable or synchronization Effect is needed.**

<!--
Source: https://react.dev/learn/choosing-the-state-structure
This shortened example illustrates the existing approach in components/Results.jsx.
The actual component also applies search, category, and open-now filters.
-->

---

## A decision framework

| Ask about the value | Starting point |
| --- | --- |
| Can we calculate it from existing data? | Derive it during rendering |
| Does it describe navigation or a shareable view? | React Router and the URL |
| Is it a saved record from the API? | TanStack Query in our target design |
| Does one page or nearby group need it? | `useState` and props |
| Do distant components need the same UI value? | State in a provider, shared via Context |

Choose based on **ownership and use**, not the variable's name.

<!--
Sources: Lesson 25, Phase 4; https://react.dev/learn/choosing-the-state-structure;
https://react.dev/learn/passing-data-deeply-with-context
A filter may move into URL search parameters when requirements include sharing it.
This table is a starting point for this application, not an exhaustive rule for all React apps.
-->

---

## Decisions in the resources app

| Value | Category | Intended owner |
| --- | --- | --- |
| `virtualOnly` | Local UI | Directory page state |
| `theme` | Shared client | `ThemeProvider` |
| Saved resources | Server | Query cache in the target design |
| `/admin/:resourceId` | Routing | React Router |
| Unsaved form fields | Local UI | `ResourceForm` |
| Filtered results | Derived | Calculation from data and filters |

Let's explain **why** each value belongs there.

<!--
Sources: starter ResourceDirectoryPage.jsx, ThemeProvider.jsx, router.js,
ResourceForm.jsx, and Results.jsx. The saved resources row describes the lesson's
proposed architecture, not the starter's current loader implementation.
-->

---

## A selected ID and a selected record

**The ID describes our choice.**\
A temporary directory selection can live in page state.

**The record describes the resource.**\
Its current title and hours come from the server data.

If selection changes the destination, the ID belongs in the URL.

Keeping an entire record in separate selection state can leave us displaying an old copy.

<!--
Sources: Lesson 25, Phase 7; https://react.dev/learn/choosing-the-state-structure
The starter's useSelectedResource hook persists the entire object in sessionStorage.
Contrast this with the admin route, which identifies the resource in the URL.
-->

---

## An edit form owns a draft

```jsx
const [formData, setFormData] = useState(initialData);
```

The saved record and an **unsaved draft** have different purposes.

- Typing changes the draft.
- Saving submits the intended changes to the API.
- Cancel or Reset discards or restores the draft as designed.

The app needs an explicit rule for initializing and resetting a draft.

<!--
Sources: starter components/ResourceForm.jsx and pages/AdminPage.jsx.
AdminPage supplies key={resourceId ?? 'new'}, so switching records remounts the form.
Source: https://react.dev/learn/choosing-the-state-structure
A deliberate editable draft is different from continuously mirroring server data.
Discuss what should happen if background data changes while someone is typing.
-->

---

## Common mistakes

| Pattern | What can go wrong? |
| --- | --- |
| API records copied into Context | Another copy needs synchronization |
| Query results copied into `useState` | The local copy can become stale |
| Context for a single page toggle | The value reaches farther than needed |
| URL ID copied into separate selection state | Back and refresh can expose disagreement |

Aim for **one clear owner for each value**.

<!--
Sources: Lesson 25, Phase 5; https://react.dev/learn/choosing-the-state-structure;
https://react.dev/learn/passing-data-deeply-with-context
Context can technically contain any value. It does not provide server caching or
invalidation by itself. Avoid claiming that putting data in Context inherently breaks caching.
-->

---

## Loaders and queries can work together

React Router supports data loading and mutations too.

For the lesson's Query-based design:

- Router owns navigation and route parameters.
- Query owns the server cache and its update lifecycle.
- A loader can prepare data through that same Query client.

The problem is **independent copies with competing update paths**.

<!--
Sources: https://reactrouter.com/start/data/data-loading
https://tanstack.com/query/latest/docs/framework/react/guides/prefetching
The starter's loader/action approach is valid. A migration must choose or deliberately
integrate data ownership. Merely using loaders and queries together is not a mistake.
-->

---

## After a successful save

In a Query-based version, a mutation can invalidate affected queries.

```jsx
await queryClient.invalidateQueries({
  queryKey: ['resources'],
});
await queryClient.invalidateQueries({
  queryKey: ['resource', resourceId],
});
```

Matching queries become stale. Active queries normally refetch.\
The UI reads the updated cache when the requests succeed.

<!--
Source: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
Conceptual TanStack Query v5 example after an update, not code in this starter.
Assume queryClient comes from useQueryClient and resourceId is the saved record's ID.
Use keys matching the actual queries. ['resources'] does not match ['resource', id].
Disabled queries and queries with static staleTime have special refetch behavior.
If Devtools are installed in a Query-based project, observe stale and fetching states.
-->

---

## Extension: optimistic updates

An optimistic update shows the expected result **before** the server confirms it.

1. Show a temporary pending item, or update the cache optimistically.
2. If the request fails, show the error and undo any optimistic cache change.
3. Reconcile with server data when the request settles.

The strategy needs a recovery path as well as a fast response.

<!--
Source: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
Optional discussion connected to the opening Learning Outcome Guide in the lesson.
The main lesson focuses on choosing owners. This slide is not a full implementation lab.
For cache updates, discuss cancelling relevant in-flight queries, taking a snapshot,
restoring it on error, and invalidating on settlement. Consider overlapping mutations.
For a temporary UI item based on mutation variables, no cache rollback may be needed.
-->

---

<!-- _class: lead -->

# Activity

Let's audit the NAIT resources application.

What does our code actually do today?

---

## Our starting point

Open the Lesson 25 starter, or your continuing Lesson 24 project.

The checked-in Lesson 25 starter currently has:

- React Router loaders and an action for API work.
- `ThemeProvider` for shared theme state.
- Page and form state managed with `useState`.
- A selected resource object persisted in `sessionStorage`.

**TanStack Query is not installed in this starter.**

<!--
Checked sources: ../example/lesson-25-starter/frontend/package.json,
src/main.jsx, src/router.js, src/context/ThemeProvider.jsx,
src/pages/ResourceDirectoryPage.jsx, and src/hooks/useSelectedResource.js.
Use the learner's actual implementation when recording current owners.
Students who completed a Query migration in Lesson 24 may have a different starting point.
-->

---

## Our inspection route

Start in `frontend/src/` and follow one value at a time.

| File | What we'll look for |
| --- | --- |
| `pages/ResourceDirectoryPage.jsx` | Filters and the resource list |
| `context/ThemeProvider.jsx` | Theme ownership and distribution |
| `router.js` | Loaders, save action, and route IDs |
| `hooks/useSelectedResource.js` | Stored selection and persistence |
| `components/ResourceForm.jsx` | Unsaved draft fields |

For each value: **where is it created, read, and changed?**

<!--
Source: current Lesson 25 starter file structure.
Also inspect components/Results.jsx for derived filtering.
The old hooks/useResources.js is present, but its imports and calls in the pages are
commented out. A file's existence does not mean the running app uses it.
-->

---

## An audit records evidence

Let's begin a table, then add the remaining values together.

| Value | Category | Current owner | Decision |
| --- | --- | --- | --- |
| `virtualOnly` | Local UI | Directory page | Keep local |
| `theme` | Shared client | Theme provider | Keep shared |
| `resources` | Server | Router loader | Plan Query ownership if migrating |
| Selected record copy | Server snapshot | Selection hook | Consider storing only the ID |

Explain the reason before changing the code.

<!--
Source: Lesson 25 Student Exercise and the inspected starter.
Distinguish the selection intent (client state) from the copied saved record (server snapshot).
The table is a worked beginning. Ask students to add route ID, draft fields, and derived results.
-->

---

## A stale-details investigation

Let's trace a possible sequence:

1. Select a resource in the directory.
2. Edit that resource's title in Admin and save.
3. Return to the directory and compare the list with Details.
4. Refresh and inspect the stored selection in browser DevTools.

**Prediction:** could the list and Details show different titles?

Which copy does each part of the interface read?

<!--
Source: starter useSelectedResource.js, ResourceDirectoryPage.jsx, Results.jsx, and router.js.
Expected explanation: the list reads loader data, while Details reads the selected
object restored from sessionStorage. Saving through Admin does not update that stored object.
Treat this as an investigation students run, not a claim that the demo has been executed here.
Reselecting the item replaces the selection with an object from the refreshed list.
-->

---

## A possible selection refactor

Simplified component sketch, with persistence left out:

```diff
- const [selectedResource, setSelectedResource] = useState(null);
+ const [selectedResourceId, setSelectedResourceId] = useState(null);
+ const selectedResource = resources.find(
+   resource => resource.id === selectedResourceId
+ ) ?? null;

  <Results
-   onSelectResource={setSelectedResource}
+   onSelectResource={resource => setSelectedResourceId(resource.id)}
  />
```

Store our choice once. Derive its details from current resource data.

<!--
Source: https://react.dev/learn/choosing-the-state-structure
This is a design sketch, not a drop-in patch for the current persistence hook.
Diff markers show changes and must not be copied into JavaScript.
Results' other props are omitted. The real hook and its callers need coordinated edits.
If retaining persistence, store an ID, handle the old object format, and handle missing records.
Deriving from the list assumes the list contains the details the UI needs.
With partial list records, use a detail query keyed by the selected ID instead.
-->

---

## Activity checkpoint

We should be able to explain:

- Why `virtualOnly` can stay in the directory page.
- How Context makes the provider's theme available.
- Why the selected ID and saved details have different owners.
- Where API requests run in our current implementation.
- What must change together if we migrate server data to Query.

**Keep working behavior while making ownership clearer.**

<!--
Source: Lesson 25 Student Exercise.
If discussing a Query migration, include QueryClientProvider, queries, mutations,
pending/error UI, and cache invalidation. Do not remove loaders without replacing
their loading/error responsibilities, or actions without replacing submission behavior.
-->

---

<!-- _class: lead -->

# Practice

Choose the owner. Explain the reason.

Then test the behavior your choice is meant to support.

---

## Partner scenarios

For each scenario, choose a tool and name one deciding requirement.

1. A search field filters only the current page.
2. A search view must survive refresh and be shareable.
3. A UI preference controls a profile panel across several routes.
4. A saved user profile comes from an API.
5. A selected resource needs a bookmarkable details view.
6. A resource list must refresh after a successful edit.

What extra information would change your answer?

<!--
Adapted from Lesson 25, Phase 8, with requirements made explicit.
Suggested discussion: 1 local state; 2 URL search parameters via Router;
3 shared client state, with Context if consumers are distant; 4 server state via Query;
5 URL route parameter plus server data for details; 6 mutation plus affected-query invalidation.
A logged-in user profile is not automatically client state merely because it appears in the UI.
Keep answers in presenter notes so students can reason before the discussion.
-->

---

## Independent practice: Users and Posts

Continue the project described in the Lesson 25 homework.

Create `STATE_ANALYSIS.md` in that project's root:

- Inventory the major state values and their categories.
- Record each current owner and any proposed change.
- Explain at least **three** state-management decisions.
- Refactor a justified issue and record how you checked it.

Keep the task focused on state ownership and existing behavior.

<!--
Source: ../example/lesson-25-starter/homework.md, Parts 1–6.
Use the linked homework for full requirements. It expects the continuing Users and
Posts project to use TanStack Query for API data and Context where appropriate.
If no incorrect usage is found, justify the current choices instead of inventing a refactor.
-->

---

## Practice checks

After a change, verify the behavior affected by that decision.

- Filters and selection still display the expected records.
- URL-based selections survive refresh and browser Back.
- Saved changes appear wherever that record is displayed.
- Pending and failed requests give useful feedback.
- A missing or deleted selected record has a safe fallback.

An optimistic update also needs a tested failure-recovery path.

<!--
Sources: Lesson 25 Student Exercise; ../example/lesson-25-starter/homework.md,
Part 6; https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
These are behavior checks for the student's project, not claims about tests already run.
-->

---

## Exit ticket

Choose one value from your application and explain:

1. Who owns it, and who needs to read it?
2. Is it local UI, shared client, server, routing, or derived data?
3. Which tool fits, and why?
4. What could go wrong if we kept another independent copy?

**Our goal: a clear owner and a deliberate update path for each value.**

<!--
Source: Lesson 25 Key Concepts Reinforced and Student Exercise.
Derived data is calculated from existing inputs rather than introducing another owner.
-->

---

## Lesson and reference material

- [Lesson 25 notes](https://dg-inclass.github.io/sdev-2150/lessons/25/)
- [Starter walkthrough](../example/lesson-25-starter/README.md) and [homework](../example/lesson-25-starter/homework.md)
- [React: choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
- [React: passing data with Context](https://react.dev/learn/passing-data-deeply-with-context)
- [React Router: data loading](https://reactrouter.com/start/data/data-loading)
- [TanStack Query: invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation)
- [TanStack Query: optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates)

<!--
Local lesson used for this deck: http://localhost:4321/sdev-2150/lessons/25/
Additional reference for deliberate Router/Query integration:
https://tanstack.com/query/latest/docs/framework/react/guides/prefetching
-->
