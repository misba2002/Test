import assert, { deepStrictEqual } from 'assert';

function solution(D) {
    const dayNamesArray = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    let daySums = {};

    // Step 1: Sum values for each weekday
    for (let dateStr in D) {
        let date = new Date(dateStr);
        let day = dayNamesArray[date.getDay()];
        daySums[day] = (daySums[day] || 0) + D[dateStr];
    }

    // Step 2: Fill missing days
    let resultObject = {};
    for (let i = 0; i < 7; i++) {
        let day = dayNamesArray[i];

        if (daySums[day] !== undefined) {
            resultObject[day] = daySums[day];
        } else {
            // Find nearest previous filled day
            let prevIndex = (i + 6) % 7;
            while (!resultObject[dayNamesArray[prevIndex]] && daySums[dayNamesArray[prevIndex]] === undefined) {
                prevIndex = (prevIndex + 6) % 7;
            }

            // Find nearest next filled day
            let nextIndex = (i + 1) % 7;
            while (!resultObject[dayNamesArray[nextIndex]] && daySums[dayNamesArray[nextIndex]] === undefined) {
                nextIndex = (nextIndex + 1) % 7;
            }

            let prevValue = resultObject[dayNamesArray[prevIndex]] ?? daySums[dayNamesArray[prevIndex]];
            let nextValue = resultObject[dayNamesArray[nextIndex]] ?? daySums[dayNamesArray[nextIndex]];

           resultObject[day] = Math.floor((prevValue + nextValue) / 2);
        }
    }

    return resultObject;
}

// =====================
// UNIT TESTS
// =====================

// Test 1: All days present
let input1 = {
    "2020-01-01": 4, "2020-01-02": 4, "2020-01-03": 6, 
    "2020-01-04": 8, "2020-01-05": 2, "2020-01-06": 6, "2020-01-07": 2
};
let expected1 = { "Sun": 2, "Mon": 6, "Tue": 2, "Wed": 4, "Thu": 4, "Fri": 6, "Sat": 8 };
deepStrictEqual(solution(input1), expected1);

// Test 2: Missing Thu & Fri
let input2 = {
    "2020-01-01": 6, "2020-01-04": 12, "2020-01-05": 14, 
    "2020-01-06": 2, "2020-01-07": 4
};
let expected2 = { "Sun": 14, "Mon": 2, "Tue": 4, "Wed": 6, "Thu": 9, "Fri": 10, "Sat": 12 };
deepStrictEqual(solution(input2), expected2);

// Test 3: Only Mon & Sun present
let input3 = { "2020-01-05": 30, "2020-01-06": 10 };
let result3 = solution(input3);
assert(result3.Mon === 10 && result3.Sun === 30);

// Test 4: Multiple entries for same day
let input4 = { "2020-01-06": 5, "2020-01-13": 15, "2020-01-07": 20 };
let expected4 = solution(input4);
assert(expected4.Mon === 20 && expected4.Tue === 20);

// Test 5: Negative numbers
let input5 = { "2020-01-06": -5, "2020-01-07": 15 };
let result5 = solution(input5);
assert(result5.Mon === -5 && result5.Tue === 15);

console.log("✅ All tests passed!");
