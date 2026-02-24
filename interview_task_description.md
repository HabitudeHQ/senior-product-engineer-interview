# ***DEPRECATED*** Senior Product Engineer Interview Task: HTMLSanitize Refactoring

## Replaced with the [ NEW (2026) Senior Product Engineer Interview Task ](https://github.com/HabitudeHQ/new-senior-product-engineer-interview)
This original task was designed to be completed async, ahead of a second interview.  Arbor is now moving to in-interview techical tasks.  DO NOT use this (old) version without approval from your line manager.

## Overview

This task assesses your ability to refactor existing code into maintainable, testable, and reusable components. You will work with a function that sanitizes HTML content and processes email/SMS recipients, but has grown organically and needs restructuring.

## Context

The `htmlSanitize.js` file contains a single function that handles multiple responsibilities:

- HTML sanitization for email content
- Email address validation
- UK mobile phone number validation and formatting
- Recipient list processing

While functional, this code has several opportunities for improvement in terms of reusability, testability, and separation of concerns.

## Your Task

Refactor the `HTMLSanitize` function into a set of well-structured, reusable functions that:

1. **Separate concerns** - Break down the monolithic function into focused, single-responsibility units
2. **Improve testability** - Each function should be independently testable
3. **Enhance reusability** - Extract logic that could be used in other parts of an application
4. **Maintain functionality** - The refactored code should produce identical outputs to the original
5. **Handle edge cases** - Consider and handle boundary conditions appropriately

## Exemplar Input

To get you started, here's a representative input that the function should handle:

**Note** - although the function currently handles a combination of email addresses and phone numbers, this is never the reality. You can assume either a list of emails OR a list of phone numbers, never a combination of both.

```javascript
const exampleInput = {
  to: "user@example.com|^^|another.user@test.com|^^|invalid-email",
  cc: "cc.user@example.com",
  bcc: "bcc1@test.com|^^|bcc2@example.org",
  subject: "<script>alert('xss')</script>Important Meeting",
  html: `
    <div>
      <h1>Meeting Agenda</h1>
      <p>Please review the following items:</p>
      <ul>
        <li>Budget review</li>
        <li>Q4 planning</li>
      </ul>
      <table class="hab-table" style="border: 1px solid #ccc;">
        <tr>
          <th>Item</th>
          <td>Details</td>
        </tr>
      </table>
      <script>maliciousCode()</script>
      <a href="https://example.com" onclick="alert('bad')">Link</a>
    </div>
  `,
  allowList: "p,br,b,i,em,strong,a,ul,ol,li,h1,h2,h3,h4,h5,table,tr,td,th",
};

// Expected behavior:
// - Sanitizes HTML, removing script tags and dangerous attributes
// - Validates and formats email addresses
// - Validates and formats phone numbers appropriately
// - Filters out invalid recipients
// - Returns formatted recipient lists and sanitized content
```

### Expected Output

```javascript
{
  Recipients: "user@example.com,another.user@test.com",
  Cc: "cc.user@example.com",
  Bcc: "bcc1@test.com,bcc2@example.org",
  Subject: "Important Meeting",
  HtmlBody: `<div>
      <h1>Meeting Agenda</h1>
      <p>Please review the following items:</p>
      <ul>
        <li>Budget review</li>
        <li>Q4 planning</li>
      </ul>
      <table class="hab-table" style="border: 1px solid #ccc;">
        <tr>
          <th>Item</th>
          <td>Details</td>
        </tr>
      </table>

      <a href="https://example.com">Link</a>
    </div>`,
  TextBody: "'Meeting Agenda\n' +
    'Please review the following items:\n' +
    'Budget review\n' +
    'Q4 planning\n' +
    'Item\n' +
    'Details\n' +
    'Link'"
}


// Note:
// - "invalid-email" was filtered out from the Recipients
// - Script tags and onclick attributes were removed from HtmlBody
// - XSS attempt removed from Subject
// - TextBody contains plain text with all HTML stripped
```

## Evaluation Criteria

Your submission will be evaluated on:

### Code Quality

- Clear separation of concerns
- Appropriate function naming and structure
- Code readability and documentation
- Proper error handling

### Reusability

- Functions are generic and could be used elsewhere
- Minimal coupling between components
- Configuration over hard-coding where appropriate

### Testing

- Comprehensive test coverage
- Tests cover happy paths, edge cases, and error conditions
- Tests are well-organized and documented
- Use of appropriate testing patterns

### Technical Decision Making

- Thoughtful choices about what to extract vs. what to keep together
- Appropriate balance between DRY and clarity
- Recognition of trade-offs in design decisions

## Test Requirements

After reviewing the exemplar input, you are expected to:

1. **Write comprehensive unit tests** for each extracted function
2. **Include integration tests** that verify the overall behavior
3. **Cover edge cases** such as:

   - Empty inputs
   - Malformed email addresses
   - Various UK phone number formats (with/without country code, with spaces/dashes)
   - International phone numbers should not be expected right now (UK only)
   - HTML with deeply nested or malicious content
   - Missing or null parameters
   - Multiple recipients with some invalid entries

4. **Document test scenarios** - Include comments explaining what each test validates and why

## Deliverables

1. **Refactored code** - Well-structured JavaScript/TypeScript files
2. **Test suite** - Complete test coverage with clear descriptions
3. **Brief documentation** (5-10 minutes read) explaining:
   - Your refactoring approach and reasoning
   - Key design decisions and trade-offs
   - Any assumptions made
   - Potential future improvements

## Time Guidance

This task is designed to take approximately 2-3 hours. Focus on demonstrating your thought process and engineering judgement rather than achieving perfection.

## Notes

- You may use any testing framework you're comfortable with (Jest, Mocha, Vitest, etc.)
- You may restructure the file organization however you see fit
- External libraries can be used, though think about the potential implications of this
- The UK phone number logic is intentionally simplistic - you don't need to implement full international number validation
- Console.logs/errors are fine for now re observability

## Questions to Consider

As you work through this task, think about:

- What makes a function "reusable"?
- How do you balance function granularity with maintainability?
- What obseervability measures would you expect to see in a production ready function like this?
- What are the security implications of HTML sanitization?
- How would you extend this to support international phone numbers in the future?
- What validation edge cases exist for email addresses and phone numbers?

---

**Good luck! We're excited to see your approach to this problem.**
