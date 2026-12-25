# days-in-year

A lightweight utility to calculate how many days have passed and how many days remain in the current year—as either a day count or a percentage. Automatically accounts for leap years.

## Installation

```bash
npm install days-in-year
```

## Quick Start

### ES Modules (`import`)
```javascript
import { getDaysPassed, getDaysRemaining } from 'days-in-year';

// Get raw day counts
console.log(getDaysPassed());    // 120
console.log(getDaysRemaining()); // 245

// Get percentages of the current year
console.log(getDaysPassed(true));    // 32.88
console.log(getDaysRemaining(true)); // 67.12
```

### CommonJS (`require`)
```javascript
const { getDaysPassed, getDaysRemaining } = require('days-in-year');

// Get raw day counts
console.log(getDaysPassed());    // 120
console.log(getDaysRemaining()); // 245

// Get percentages of the current year
console.log(getDaysPassed(true));    // 32.88
console.log(getDaysRemaining(true)); // 67.12
```

## API Reference

### `getDaysPassed([asPercentage])`

Returns the number of full days that have elapsed since January 1st of the current year (in UTC).

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `asPercentage` | `boolean` | No | `false` | When `true`, returns the value as a percentage of the total year, rounded to 2 decimal places. |

**Returns:** `number` — Elapsed days (or percentage if `asPercentage` is `true`).

---

### `getDaysRemaining([asPercentage])`

Returns the number of days left in the current calendar year.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `asPercentage` | `boolean` | No | `false` | When `true`, returns the value as a percentage of the total year, rounded to 2 decimal places. |

**Returns:** `number` — Remaining days (or percentage if `asPercentage` is `true`).

## Notes
* **Leap years:** Automatically detects leap years (366 days vs. 365 days) when calculating remaining days and percentages.
* **Invalid parameter types:** If a non-boolean value is passed to `asPercentage`, both functions safely fall back to returning the raw day count.

# test
