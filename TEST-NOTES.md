# Calculator test notes

Run these tests yourself in the browser and record what you observe.

| Test | First number | Second number | Operation | Expected result |
|---|---:|---:|---|---:|
| 1 | 8 | 2 | Add | 10 |
| 2 | 8 | 2 | Subtract | 6 |
| 3 | 8 | 2 | Multiply | 16 |
| 4 | 8 | 2 | Divide | 4 |
| 5 | 8 | 0 | Divide | Helpful division-by-zero message |

Also try leaving one input blank. The app should ask you to enter both numbers.

## What changed

- Added separate JavaScript functions for addition, subtraction, multiplication and division.
- Read both values from the number inputs and converted them using `Number()`.
- Added checks for blank/invalid input and division by zero.
- Used a `switch` statement to choose the requested operation.
- Displayed the answer or a helpful error message on the page.

## One thing I learned

JavaScript input values are read as text, so I need to convert them to numbers before doing arithmetic. I also learned to validate input before performing an operation.

## My test observations

After you run the tests, write what actually happened here:

- Test 1:
- Test 2:
- Test 3:
- Test 4:
- Test 5:
- Blank-input check:
