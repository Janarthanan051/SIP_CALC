# SIP Calculator with Report Generation

A comprehensive Systematic Investment Plan (SIP) calculator with advanced reporting capabilities. Export your investment projections in PDF, DOCX, and JPG formats.

## Features

### 💰 SIP Calculation
- **Monthly Investment**: Set your monthly SIP amount (₹100 - ₹100,000)
- **Time Period**: Choose investment duration (1-40 years)
- **Expected Returns**: Set expected annual return rate (1-30%)
- **Real-time Calculation**: Results update instantly
- **Interactive Sliders**: Easy input adjustment

### 📊 Visualization
- **Investment Growth Chart**: Visual representation of investment vs returns
- **Year-wise Breakdown**: Detailed table showing yearly progression
- **Color-coded Results**: Easy-to-read result cards

### 📄 Export Options
1. **PDF Export** - Professional report with all calculations and charts
2. **DOCX Export** - Editable Word document with complete breakdown
3. **JPG Export** - High-quality image for quick sharing

## How to Use

1. **Open the Calculator**
   - Simply open `index.html` in any modern web browser
   - No installation or server required

2. **Enter Investment Details**
   - Monthly Investment: Amount you plan to invest each month
   - Time Period: How many years you want to invest
   - Expected Return: Annual return rate (typically 10-15% for equity funds)

3. **Calculate**
   - Click the "Calculate" button
   - View your investment summary, chart, and yearly breakdown

4. **Export Report**
   - Click any export button to download the report:
     - 📄 PDF - For professional documentation
     - 📝 DOCX - For editing and customization
     - 🖼️ JPG - For quick sharing on social media

## Technology Stack

- **HTML5** - Structure
- **CSS3** - Styling with modern gradients and animations
- **JavaScript (ES6+)** - Core functionality
- **Chart.js** - Interactive charts
- **jsPDF** - PDF generation
- **docx.js** - Word document generation
- **html2canvas** - Image capture

## SIP Calculation Formula

The calculator uses the standard SIP future value formula:

**FV = P × ({[1 + i]^n – 1} / i) × (1 + i)**

Where:
- FV = Future Value
- P = Monthly investment amount
- i = Expected monthly return (Annual Return / 12 / 100)
- n = Total number of months (Years × 12)

## Example Calculation

**Input:**
- Monthly Investment: ₹5,000
- Time Period: 10 years
- Expected Return: 12% per annum

**Output:**
- Total Investment: ₹6,00,000
- Estimated Returns: ₹5,49,329
- Total Value: ₹11,49,329

## Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## File Structure

```
SIP-CALC/
│
├── index.html      # Main HTML file
├── styles.css      # Stylesheet
├── script.js       # JavaScript functionality
└── README.md       # Documentation
```

## Features Breakdown

### Real-time Updates
- Input fields sync with sliders
- Instant calculation on button click
- Responsive layout for all devices

### Professional Reports
- **PDF**: Multi-page report with headers, footers, and page numbers
- **DOCX**: Formatted tables and styled text
- **JPG**: High-resolution 2x scaled image

### Year-wise Analysis
View detailed breakdown for each year including:
- Cumulative invested amount
- Estimated returns for that period
- Total portfolio value

## Notes

- **Disclaimer**: This calculator is for educational purposes only. Actual returns may vary based on market conditions.
- **Tax Implications**: Returns shown are pre-tax. Consider tax implications for actual returns.
- **Market Risk**: SIP investments are subject to market risks. Past performance doesn't guarantee future results.

## Future Enhancements

Potential features for future versions:
- [ ] Step-up SIP calculator
- [ ] Inflation adjustment
- [ ] Goal-based planning
- [ ] Multiple SIP comparison
- [ ] Email report functionality
- [ ] Save/Load calculations

## License

Free to use for personal and educational purposes.

---

**Created**: January 2026  
**Version**: 1.0.0  

Happy Investing! 💰📈
