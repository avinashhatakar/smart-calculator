# Smart Calculator V2.3

### Advanced Responsive Web-Based Calculator

A modern, lightweight, user-friendly, multilingual calculator application designed for mobile phones, tablets, laptops and desktop computers.

## 1. Application Information

- Application: Smart Calculator
- Version: V2.3
- Developer: Swapnapurti Paints & Services
- Platform: Web Application / Progressive Web App (PWA)
- Technology: HTML5, CSS3 and JavaScript
- Hosting: XAMPP / Web Hosting
- Database: Not required
- API Key: Not required for core calculations

## 2. Calculator Modules

- Standard Calculator
- Scientific Calculator
- Indian GST Calculator
- Discount Calculator
- Profit and Loss Calculator
- EMI and Loan Calculator
- Simple Interest Calculator
- Compound Interest Calculator
- Age Calculator
- Date Difference Calculator
- Length Converter
- Weight Converter
- Area Converter
- Square Feet and Square Metre Converter
- Painting Material and Cost Calculator
- Construction Calculator
- Electricity Bill Calculator

## 3. Additional Features

- Responsive mobile, tablet and desktop layout
- Mobile and tablet dropdown navigation
- Desktop sidebar navigation
- Light and dark themes
- English, Marathi and Hindi interface
- Voice input through supported browsers
- Keyboard input support
- Persistent local calculation history
- PDF export through browser printing
- Excel (.xlsx) export
- Installable Progressive Web App
- Offline core calculations
- No external CDN dependencies

## 4. Software Requirements

- Windows 10 or Windows 11
- XAMPP with Apache
- Google Chrome or Microsoft Edge recommended
- Node.js optional for automated testing
- Internet connection optional for core calculations

MySQL, PHP and paid API services are not required.

## 5. Project Structure

```text
smart-calculator-v2.2/
│
├── index.html
├── style.css
├── app.js
├── math.js
├── manifest.json
├── sw.js
├── icon-192.png
├── icon-512.png
├── test.js
└── README.md
```

## 6. XAMPP Installation

1. Install XAMPP on your Windows computer.
2. Extract the application ZIP.
3. Copy the project folder into:

```text
C:\xampp\htdocs\smart-calculator-v2.2\
```

4. Open XAMPP Control Panel.
5. Start Apache.
6. Open Google Chrome or Microsoft Edge.
7. Visit:

```text
http://localhost/smart-calculator-v2.2/
```

## 7. Mobile and Tablet Access

Connect your computer and mobile device to the same Wi-Fi network.

Open Windows Command Prompt and run:

```cmd
ipconfig
```

Find your computer's IPv4 address.

Example:

```text
http://192.168.1.100/smart-calculator-v2.2/
```

Replace the example IP address with your actual computer IP address.

Apache and Windows Firewall must allow local network access. Do not expose the development server directly to the public internet.

## 8. PWA Installation

1. Open the application in Chrome or Edge.
2. Open the browser menu.
3. Select Install App or Add to Home Screen, if available.
4. Launch the calculator from your device.

PWA functionality requires localhost or HTTPS and successful initial caching.

## 9. V2.3 Mathematical Engine Update

The updated math.js introduces:

- Specific division-by-zero error messages
- Improved expression validation
- Unicode mathematical operator support
- Invalid bracket detection
- Numerical overflow protection
- Improved EMI calculation stability
- Strict date validation
- Leap-year anniversary handling
- Maximum expression length protection
- Improved result formatting

### Expected Calculation Results

| Expression | Expected Result |
|---|---|
| 0 / 0 | Undefined (0 ÷ 0) |
| 10 / 0 | Cannot divide by zero |
| 0 / 10 | 0 |
| 10 / 2 | 5 |
| 5 × 5 | 25 |
| 2 ^ 3 | 8 |
| 50% | 0.5 |
| (10 + 20) × 2 | 60 |
| 10 + | Invalid expression |

The app.js error handler must display the actual mathematical error message.

## 10. Security Features

- No JavaScript eval() execution
- Custom mathematical expression parser
- Input validation
- Division-by-zero protection
- Invalid expression rejection
- Content Security Policy
- Safe calculation history rendering
- Local browser storage
- No required remote database
- No automatic transmission of calculation history

## 11. Offline Support

The service worker caches application resources for offline use.

Core mathematical calculations do not require an internet connection.

Voice recognition may require internet access depending on browser implementation.

## 12. Calculation History

Calculation history is stored in browser localStorage.

- History remains available after refreshing the page.
- History can be exported.
- Clearing browser storage deletes saved history.
- History is not automatically synchronized between devices.

## 13. Testing

Install Node.js if required.

Open Command Prompt:

```cmd
cd C:\xampp\htdocs\smart-calculator-v2.2
```

Run automated tests:

```cmd
node test.js
```

Check JavaScript syntax:

```cmd
node --check math.js
node --check app.js
node --check sw.js
```

## 14. Troubleshooting

### Application not opening

- Verify Apache is running.
- Check the project folder path.
- Check the localhost URL.
- Check Apache port configuration.

### Old version still showing

- Press Ctrl + Shift + R.
- Open Developer Tools.
- Select Application.
- Select Service Workers.
- Unregister the old service worker if necessary.
- Refresh the application.

Export calculation history before clearing site storage.

### Voice input not working

- Allow microphone permissions.
- Use a supported browser.
- Use localhost or HTTPS.
- Check internet connectivity if required.

### Division error

Division by zero is undefined in ordinary arithmetic. The calculator must display an appropriate error instead of returning zero.

## 15. Known Limitations

- Voice recognition depends on browser support.
- Some interface messages may remain in English.
- PDF export uses browser printing.
- Electricity calculations use simplified configurable rates.
- Construction calculations provide basic concrete estimates.
- Painting estimates depend on user-supplied coverage and material rates.
- Browser storage is not a permanent backup.
- Full physical-device and browser compatibility testing is pending.
- V2.3 mathematical changes require integration and regression testing.

## 16. Version History

### V1.0
Standard and scientific calculator.

### V2.0
Advanced calculator modules, multilingual interface, history, export and offline PWA.

### V2.1
Premium responsive user interface.

### V2.2
Mobile and tablet dropdown navigation.

### V2.3 — Mathematical Engine Patch
Improved calculation validation, division-by-zero handling, EMI stability and date validation.

## 17. Developer and Support

Swapnapurti Paints & Services

Website: https://swapnapurtipaints.in

Email: support@swapnapurtipaints.in

---

Smart Calculator — Simple, Smart and Responsive.
