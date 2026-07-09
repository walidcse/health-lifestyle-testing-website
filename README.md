# VitalLife Health & Lifestyle Testing Website

This is a complete health and lifestyle demo website made for manual software testing practice. It supports both functional and non-functional testing activities.

## How to run in VS Code

### Option 1: Run with Node.js server, recommended
This option enables the API endpoints needed for load, stress, recovery, and reliability testing.

1. Open the folder in VS Code.
2. Open the terminal in VS Code.
3. Run:

```bash
npm start
```

4. Open this address in your browser:

```text
http://localhost:3000
```

### Option 2: Run with VS Code Live Server
1. Open the folder in VS Code.
2. Right-click `index.html`.
3. Click **Open with Live Server**.

Note: Live Server runs the website UI, but the `/api/...` endpoints will not work unless you run `node server.js`.

### Option 3: Open directly
You can also double-click `index.html`, but API testing will not work in direct file mode.

## Demo login

```text
Email: demo@vitallife.test
Password: Healthy123!
```

## Main website features

- Home page with health snapshot dashboard
- Wellness article search and category filter
- BMI calculator
- Water goal calculator
- Daily calorie estimator
- Daily habit tracker
- Appointment booking form
- Appointment dashboard
- Wellness journal with XSS-safe display
- English/Bangla localization toggle
- Light/dark theme toggle
- Browser-based load testing panel
- API health check panel
- Volume test data generator
- Export/import backup and recovery tools
- Privacy, disclaimer, and accessibility section

## API endpoints for non-functional testing

Run `npm start` first.

```text
GET  /api/status
GET  /api/health-tips
GET  /api/health-tips?q=sleep
GET  /api/slow?ms=500
GET  /api/error
GET  /api/volume?records=10000
POST /api/login
```

Example POST body for `/api/login`:

```json
{
  "email": "demo@vitallife.test",
  "password": "Healthy123!"
}
```

## Browser console unit testing helper

Open browser DevTools Console and try:

```javascript
vitalLifeTestUtils.calculateBMI(170, 65)
vitalLifeTestUtils.calculateWaterGoal(70, 'medium')
vitalLifeTestUtils.estimateCalories(25, 'gain')
vitalLifeTestUtils.isValidEmail('test@example.com')
vitalLifeTestUtils.escapeHTML('<script>alert(1)</script>')
```

## Important note

This website is for educational software testing practice only. It is not a real healthcare system and does not provide medical advice.
