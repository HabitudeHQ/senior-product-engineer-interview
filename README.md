# Senior Product Engineer Interview Task

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run the example to see current output:

```bash
npm start
```

## Task

See `interview_task_description.md` for the full task description.

## Files

- `htmlSanitize.js` - The function to refactor
- `interview_task_description.md` - Task instructions and requirements
- `package.json` - Project dependencies

## Current Behavior

The `HTMLSanitize` function currently:

- Sanitizes HTML content for safe email rendering
- Validates email addresses and phone numbers
- Processes recipient lists (to, cc, bcc)
- Returns formatted output with cleaned HTML and text versions

Run `npm start` to see the function in action with the provided example input.