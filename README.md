# BMI Calculator

A small frontend-only web app that computes Body Mass Index from height and weight, classifies the result, and shows the healthy weight range for the entered height.

## Features

- Enter height (cm) and weight (kg), get your BMI instantly
- Category classification: Underweight, Normal, Overweight, Obese (WHO ranges)
- Color-coded gauge showing where your BMI falls on a 15-40 scale
- Healthy weight range calculated for the entered height
- Input validation with friendly error messages
- Clear button to reset the form
- Works on desktop and mobile (responsive layout)
- Keyboard friendly: press Enter in either field to calculate

## How to use

1. Open `index.html` in any modern browser. No build step or server needed.
2. Type your height in centimeters and weight in kilograms.
3. Click **Calculate** (or press Enter).
4. Read your BMI, category, gauge position, and healthy weight range.

## BMI formula

```
BMI = weight (kg) / (height (m))^2
```

| BMI | Category |
| --- | --- |
| below 18.5 | Underweight |
| 18.5 - 24.9 | Normal weight |
| 25.0 - 29.9 | Overweight |
| 30.0 and above | Obese |

## Files

- `index.html` - page structure
- `styles.css` - styling, gauge, responsive layout
- `script.js` - BMI math, classification, validation, DOM updates

## Note

BMI is a general screening measure and does not account for muscle mass, age, or body composition. It is not a medical diagnosis.

## Credits

Built as a daily practice project with AI assistance (Instinct).
