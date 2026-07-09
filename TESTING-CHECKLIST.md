# Manual Testing Checklist for VitalLife Website

Use this checklist to test the website manually. You can copy these test ideas into your report.

## 1. Functional Testing

### 1.1 Unit Testing
Test one small function or feature at a time.

| Test area | What to test | Expected result |
|---|---|---|
| BMI calculator | Height 170, weight 65 | BMI result is displayed with category |
| BMI boundary | Height 49 or weight 301 | Error message is shown |
| Water calculator | Weight 70, activity medium | Daily water goal is displayed |
| Calorie estimator | Age 25, goal gain | Estimated calories are displayed |
| Email validation | Wrong email format | Form blocks submission |
| XSS sanitizer | Enter `<script>alert(1)</script>` in journal | Script is shown as text, not executed |

Browser console examples:

```javascript
vitalLifeTestUtils.calculateBMI(170, 65)
vitalLifeTestUtils.isValidEmail('wrong-email')
vitalLifeTestUtils.escapeHTML('<script>alert(1)</script>')
```

### 1.2 Integration Testing
Test whether two or more parts work together.

| Scenario | Steps | Expected result |
|---|---|---|
| Appointment form + dashboard | Submit a valid appointment | New appointment appears in dashboard |
| Habit form + progress bar | Add 2 habits and complete 1 | Progress becomes 50% |
| Language toggle + content | Click Bangla/English toggle | Main UI text changes language |
| Login + session state | Login using demo credentials | Login button changes to Logout |
| Export + import | Export data, reset, import backup | Previous data returns |

### 1.3 System Testing
Test the complete user journey.

1. Open the website.
2. Search a wellness article.
3. Calculate BMI.
4. Add a daily habit.
5. Complete the habit.
6. Submit an appointment.
7. Add a journal entry.
8. Export the browser data.
9. Reset the website.
10. Import the backup.

Expected result: The complete website works as one system without broken navigation, missing data, or console errors.

### 1.4 Sanity Testing
After a small code change, quickly check:

- Website opens correctly.
- Navigation links move to correct sections.
- BMI calculator still works.
- Habit add/delete still works.
- Appointment form still submits valid data.
- Language toggle still works.

### 1.5 Smoke Testing
Basic build verification:

- `index.html` loads.
- CSS loads correctly.
- JavaScript loads without console errors.
- Main buttons are clickable.
- Forms appear on the page.
- `npm start` starts the local server.
- `/api/status` returns a JSON response.

### 1.6 Interface Testing
Check the interface between UI, browser storage, and API.

| Interface | Test | Expected result |
|---|---|---|
| UI to localStorage | Add habit or appointment | Data remains after page refresh |
| UI to API | Click API Status | JSON status is displayed |
| API endpoint | Open `/api/health-tips` | JSON tips are returned |
| API error endpoint | Open `/api/error` | 500 error response is returned intentionally |
| Form fields | Submit invalid input | Proper error message is shown |

### 1.7 Regression Testing
After editing any code, retest the old working features:

- Login
- BMI calculator
- Habit tracker
- Appointment booking
- Journal saving
- Article search
- Language toggle
- Theme toggle
- Export/import
- API status

Expected result: New changes do not break old features.

### 1.8 Acceptance Testing
Suggested acceptance criteria:

| Requirement | Acceptance criteria |
|---|---|
| Health user can calculate BMI | Valid height and weight show BMI and category |
| User can track habits | User can add, complete, and delete habits |
| User can request consultation | Valid appointment form saves in dashboard |
| Website supports localization | English and Bangla toggle works for main labels |
| Website supports safe journal input | Script input does not execute |
| User can recover data | Export/import restores saved demo data |

### 1.9 Localization Testing
Test the language toggle.

- Click **বাংলা**.
- Check that main navigation, hero text, section titles, and buttons change.
- Click **English**.
- Check that the website returns to English.
- Check that dates in appointment dashboard display using the selected locale.

## 2. Non-functional Testing

### 2.1 Performance Testing
Use these website features:

- Click **Generate 1,000 Articles**.
- Search/filter articles.
- Check the render time displayed above the cards.
- Use browser DevTools Performance tab if needed.

Expected result: The page should remain usable and render results within an acceptable time on your device.

### 2.2 Load Testing
Run the website with:

```bash
npm start
```

Then go to **Testing Lab**:

1. Choose `/api/status`.
2. Set requests to 50.
3. Set concurrency to 5.
4. Click **Run Load Test**.

Expected result: The result should show total requests, success count, failed count, total time, average response time, minimum time, and maximum time.

### 2.3 Stress Testing
Increase the values gradually:

- Requests: 100, 200, 300, 500
- Concurrency: 10, 20, 30, 50
- Endpoint: `/api/slow?ms=200`

Expected result: The system may become slower, but it should not crash during reasonable test limits.

### 2.4 Volume Testing
Use either UI or API.

UI method:

1. Go to **Testing Lab**.
2. Generate 1,000 to 10,000 health log records.
3. Refresh the page.
4. Confirm that data remains stored or can be cleared.

API method:

```text
http://localhost:3000/api/volume?records=10000
```

Expected result: The system returns or stores many records without breaking.

### 2.5 Security Testing
Manual security checks:

| Test | Steps | Expected result |
|---|---|---|
| Invalid login | Use wrong email/password | Login is rejected |
| Password visibility | Click Show/Hide | Password field switches type safely |
| XSS test | Add script in journal | Script does not execute |
| Required consent | Submit appointment without consent | Form is blocked |
| API security headers | Inspect `/api/status` response headers | Basic security headers are present |
| Path traversal | Try URL such as `/../server.js` | Server should block or not expose invalid path |

### 2.6 Compatibility Testing
Test using:

- Chrome
- Microsoft Edge
- Firefox
- Mobile screen size using browser DevTools
- Tablet screen size
- Desktop screen size

Expected result: Layout, navigation, forms, and buttons remain usable.

### 2.7 Install Testing
Test installation/run process:

1. Download and unzip project.
2. Open folder in VS Code.
3. Run `npm start`.
4. Open `http://localhost:3000`.
5. Confirm website and API work.

Expected result: Website runs without installing extra npm packages.

### 2.8 Recovery Testing
Test backup and restore:

1. Add habits, appointments, and journal entries.
2. Export browser data.
3. Reset demo data.
4. Import the exported JSON file.

Expected result: Previous data is restored successfully.

Also test API recovery:

1. Click **Retry Failed API**.
2. The website first calls `/api/error`.
3. Then it tries `/api/status`.

Expected result: The final successful endpoint demonstrates recovery behavior.

### 2.9 Reliability Testing
Suggested checks:

- Refresh page multiple times and confirm stored data remains.
- Run API status check repeatedly.
- Run load test several times and compare success rate.
- Check that failed requests show clear error messages.
- Confirm reset/import/export does not corrupt data.

### 2.10 Usability Testing
Check:

- Text is readable.
- Buttons are clear.
- Labels are connected to form fields.
- Error messages are understandable.
- Keyboard Tab navigation works.
- Focus outline is visible.
- Mobile navigation menu is usable.

### 2.11 Compliance Testing
Check:

- Privacy notice is visible.
- Medical disclaimer is visible.
- Consent checkbox is required before appointment submission.
- The website warns users not to enter real medical information.
- Demo data can be exported and deleted.

## 3. Suggested Report Structure

1. Introduction of website
2. Testing objective
3. Testing environment
4. Functional test cases
5. Non-functional test cases
6. Screenshots of testing
7. Defects found
8. Recommendations
9. Conclusion
