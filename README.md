***Weekday Value Aggregator***

This JavaScript utility calculates the sum of values for each weekday from a given set of date-value pairs. If a weekday is missing, it estimates the value by averaging the nearest available previous and next weekday values.

***Features***

**1**.Aggregates values by weekdays (Sunday to Saturday).

**3**.Handles missing weekdays intelligently by interpolating between surrounding values.

**3**.Supports multiple entries for the same weekday.

**4**.Works with negative numbers.

***Installation***

No external dependencies are required besides Node.js.

git clone <repo-url>
cd <repo-folder>
npm install

**Usage**

**1**.Import the function and pass an object where the keys are dates in "YYYY-MM-DD" format and values are numbers:

**2**.import { solution } from './solution.js';

const data = {
    "2020-01-01": 4,
    "2020-01-02": 4,
    "2020-01-03": 6
};

const result = solution(data);
console.log(result);


Output:

{
  "Sun": 4,
  "Mon": 4,
  "Tue": 6,
  "Wed": 5,
  "Thu": 5,
  "Fri": 5,
  "Sat": 5
}


Missing weekdays are interpolated automatically.

Function
function solution(D) {
  // Implementation details here
}

***Parameters***

D Object: Key-value pairs where key is a date (YYYY-MM-DD) and value is a number.

Returns

Object: Object with keys as weekday names (Sun to Sat) and values as sums or interpolated numbers.

***Test Cases***

The following scenarios are tested:

All days present

Some days missing (interpolation applied)

Only a few days present

Multiple entries for the same weekday

Negative values

import assert, { deepStrictEqual } from 'assert';
deepStrictEqual(solution(input1), expected1);
// ...other tests

