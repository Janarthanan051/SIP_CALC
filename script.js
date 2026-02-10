// Global variables
let sipChart = null;
let calculationData = {};

// Sync sliders with input fields
document.getElementById('monthlyInvestmentSlider').addEventListener('input', function(e) {
    document.getElementById('monthlyInvestment').value = e.target.value;
});

document.getElementById('monthlyInvestment').addEventListener('input', function(e) {
    document.getElementById('monthlyInvestmentSlider').value = e.target.value;
});

document.getElementById('timePeriodSlider').addEventListener('input', function(e) {
    document.getElementById('timePeriod').value = e.target.value;
});

document.getElementById('timePeriod').addEventListener('input', function(e) {
    document.getElementById('timePeriodSlider').value = e.target.value;
});

document.getElementById('expectedReturnSlider').addEventListener('input', function(e) {
    document.getElementById('expectedReturn').value = e.target.value;
});

document.getElementById('expectedReturn').addEventListener('input', function(e) {
    document.getElementById('expectedReturnSlider').value = e.target.value;
});

// Format currency
function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

// Calculate SIP
function calculateSIP() {
    // Get input values
    const monthlyInvestment = parseFloat(document.getElementById('monthlyInvestment').value);
    const timePeriod = parseInt(document.getElementById('timePeriod').value);
    const expectedReturn = parseFloat(document.getElementById('expectedReturn').value);

    // Validate inputs
    if (isNaN(monthlyInvestment) || isNaN(timePeriod) || isNaN(expectedReturn)) {
        alert('Please enter valid values');
        return;
    }

    // Calculate
    const monthlyRate = expectedReturn / 12 / 100;
    const months = timePeriod * 12;
    
    // SIP Future Value Formula: FV = P × ({[1 + i]^n – 1} / i) × (1 + i)
    const futureValue = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    const totalInvestment = monthlyInvestment * months;
    const estimatedReturns = futureValue - totalInvestment;

    // Store calculation data for export
    calculationData = {
        monthlyInvestment,
        timePeriod,
        expectedReturn,
        totalInvestment,
        estimatedReturns,
        futureValue
    };

    // Display results
    document.getElementById('totalInvestment').textContent = formatCurrency(totalInvestment);
    document.getElementById('estimatedReturns').textContent = formatCurrency(estimatedReturns);
    document.getElementById('totalValue').textContent = formatCurrency(futureValue);

    // Show results section
    document.getElementById('resultsSection').style.display = 'block';

    // Generate yearly breakdown
    generateYearlyBreakdown(monthlyInvestment, timePeriod, monthlyRate);

    // Create chart
    createChart(monthlyInvestment, timePeriod, monthlyRate);
}

// Generate yearly breakdown table
function generateYearlyBreakdown(monthlyInvestment, years, monthlyRate) {
    const tableBody = document.getElementById('breakdownTableBody');
    tableBody.innerHTML = '';

    let yearlyData = [];

    for (let year = 1; year <= years; year++) {
        const months = year * 12;
        const invested = monthlyInvestment * months;
        const futureValue = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
        const returns = futureValue - invested;

        yearlyData.push({
            year,
            invested,
            returns,
            total: futureValue
        });

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>Year ${year}</td>
            <td>${formatCurrency(invested)}</td>
            <td>${formatCurrency(returns)}</td>
            <td><strong>${formatCurrency(futureValue)}</strong></td>
        `;
        tableBody.appendChild(row);
    }

    // Store for export
    calculationData.yearlyBreakdown = yearlyData;
}

// Create investment growth chart
function createChart(monthlyInvestment, years, monthlyRate) {
    const ctx = document.getElementById('sipChart').getContext('2d');

    // Destroy previous chart if exists
    if (sipChart) {
        sipChart.destroy();
    }

    // Prepare data
    const labels = [];
    const investedData = [];
    const totalValueData = [];

    for (let year = 1; year <= years; year++) {
        const months = year * 12;
        const invested = monthlyInvestment * months;
        const futureValue = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));

        labels.push(`Year ${year}`);
        investedData.push(invested);
        totalValueData.push(futureValue);
    }

    // Create chart
    sipChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Total Investment',
                    data: investedData,
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Total Value',
                    data: totalValueData,
                    borderColor: 'rgb(16, 185, 129)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Investment Growth Over Time',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += formatCurrency(context.parsed.y);
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + (value / 100000).toFixed(1) + 'L';
                        }
                    }
                }
            }
        }
    });
}

// Export to PDF
async function exportToPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text('SIP Investment Report', 105, 20, { align: 'center' });

    // Add date
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN')}`, 105, 28, { align: 'center' });

    // Add investment parameters
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Investment Parameters:', 20, 45);

    doc.setFontSize(11);
    doc.text(`Monthly Investment: ${formatCurrency(calculationData.monthlyInvestment)}`, 20, 55);
    doc.text(`Time Period: ${calculationData.timePeriod} years`, 20, 63);
    doc.text(`Expected Annual Return: ${calculationData.expectedReturn}%`, 20, 71);

    // Add results
    doc.setFontSize(14);
    doc.setTextColor(37, 99, 235);
    doc.text('Investment Summary:', 20, 88);

    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text(`Total Investment: ${formatCurrency(calculationData.totalInvestment)}`, 20, 98);
    doc.text(`Estimated Returns: ${formatCurrency(calculationData.estimatedReturns)}`, 20, 106);
    
    doc.setFontSize(12);
    doc.setTextColor(16, 185, 129);
    doc.text(`Total Value: ${formatCurrency(calculationData.futureValue)}`, 20, 116);

    // Add chart
    const canvas = document.getElementById('sipChart');
    const chartImage = canvas.toDataURL('image/png');
    doc.addImage(chartImage, 'PNG', 15, 125, 180, 90);

    // Add yearly breakdown table
    doc.addPage();
    doc.setFontSize(14);
    doc.setTextColor(37, 99, 235);
    doc.text('Year-wise Breakdown:', 20, 20);

    let yPos = 30;
    doc.setFontSize(10);
    doc.setTextColor(0);

    // Table header
    doc.setFillColor(37, 99, 235);
    doc.rect(20, yPos, 170, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.text('Year', 25, yPos + 6);
    doc.text('Invested Amount', 60, yPos + 6);
    doc.text('Returns', 110, yPos + 6);
    doc.text('Total Value', 150, yPos + 6);

    yPos += 10;
    doc.setTextColor(0);

    // Table rows
    calculationData.yearlyBreakdown.forEach((data, index) => {
        if (yPos > 270) {
            doc.addPage();
            yPos = 20;
        }

        if (index % 2 === 0) {
            doc.setFillColor(240, 240, 240);
            doc.rect(20, yPos - 2, 170, 7, 'F');
        }

        doc.text(`Year ${data.year}`, 25, yPos + 4);
        doc.text(formatCurrency(data.invested), 60, yPos + 4);
        doc.text(formatCurrency(data.returns), 110, yPos + 4);
        doc.text(formatCurrency(data.total), 150, yPos + 4);

        yPos += 8;
    });

    // Add footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(`Page ${i} of ${pageCount}`, 105, 290, { align: 'center' });
        doc.text('SIP Calculator - For educational purposes only', 105, 285, { align: 'center' });
    }

    // Save PDF
    doc.save(`SIP_Report_${new Date().getTime()}.pdf`);
}

// Export to DOCX
async function exportToDOCX() {
    const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType } = docx;

    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                // Title
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "SIP Investment Report",
                            bold: true,
                            size: 32,
                            color: "2563EB"
                        })
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 200 }
                }),

                // Date
                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Generated on: ${new Date().toLocaleDateString('en-IN')}`,
                            italics: true,
                            size: 20
                        })
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 400 }
                }),

                // Investment Parameters Section
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "Investment Parameters",
                            bold: true,
                            size: 28,
                            color: "2563EB"
                        })
                    ],
                    spacing: { before: 200, after: 200 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Monthly Investment: ${formatCurrency(calculationData.monthlyInvestment)}`,
                            size: 24
                        })
                    ],
                    spacing: { after: 100 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Time Period: ${calculationData.timePeriod} years`,
                            size: 24
                        })
                    ],
                    spacing: { after: 100 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Expected Annual Return: ${calculationData.expectedReturn}%`,
                            size: 24
                        })
                    ],
                    spacing: { after: 400 }
                }),

                // Results Section
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "Investment Summary",
                            bold: true,
                            size: 28,
                            color: "2563EB"
                        })
                    ],
                    spacing: { before: 200, after: 200 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Total Investment: ${formatCurrency(calculationData.totalInvestment)}`,
                            size: 24
                        })
                    ],
                    spacing: { after: 100 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Estimated Returns: ${formatCurrency(calculationData.estimatedReturns)}`,
                            size: 24
                        })
                    ],
                    spacing: { after: 100 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Total Value: ${formatCurrency(calculationData.futureValue)}`,
                            bold: true,
                            size: 26,
                            color: "10B981"
                        })
                    ],
                    spacing: { after: 400 }
                }),

                // Yearly Breakdown Section
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "Year-wise Breakdown",
                            bold: true,
                            size: 28,
                            color: "2563EB"
                        })
                    ],
                    spacing: { before: 200, after: 200 }
                }),

                // Create table
                new Table({
                    width: {
                        size: 100,
                        type: WidthType.PERCENTAGE
                    },
                    rows: [
                        // Header row
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph({ text: "Year", bold: true })],
                                    width: { size: 25, type: WidthType.PERCENTAGE }
                                }),
                                new TableCell({
                                    children: [new Paragraph({ text: "Invested Amount", bold: true })],
                                    width: { size: 25, type: WidthType.PERCENTAGE }
                                }),
                                new TableCell({
                                    children: [new Paragraph({ text: "Returns", bold: true })],
                                    width: { size: 25, type: WidthType.PERCENTAGE }
                                }),
                                new TableCell({
                                    children: [new Paragraph({ text: "Total Value", bold: true })],
                                    width: { size: 25, type: WidthType.PERCENTAGE }
                                })
                            ]
                        }),
                        // Data rows
                        ...calculationData.yearlyBreakdown.map(data => 
                            new TableRow({
                                children: [
                                    new TableCell({
                                        children: [new Paragraph(`Year ${data.year}`)]
                                    }),
                                    new TableCell({
                                        children: [new Paragraph(formatCurrency(data.invested))]
                                    }),
                                    new TableCell({
                                        children: [new Paragraph(formatCurrency(data.returns))]
                                    }),
                                    new TableCell({
                                        children: [new Paragraph(formatCurrency(data.total))]
                                    })
                                ]
                            })
                        )
                    ]
                }),

                // Footer
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "\n\nSIP Calculator - For educational purposes only",
                            italics: true,
                            size: 18,
                            color: "666666"
                        })
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 400 }
                })
            ]
        }]
    });

    // Generate and download
    Packer.toBlob(doc).then(blob => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `SIP_Report_${new Date().getTime()}.docx`;
        link.click();
        URL.revokeObjectURL(url);
    });
}

// Export to Image (JPG)
async function exportToImage() {
    const resultsSection = document.getElementById('resultsSection');
    
    // Temporarily hide export buttons
    const exportSection = document.querySelector('.export-section');
    exportSection.style.display = 'none';

    // Capture the results section
    html2canvas(resultsSection, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false
    }).then(canvas => {
        // Convert to JPG
        const link = document.createElement('a');
        link.download = `SIP_Report_${new Date().getTime()}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.95);
        link.click();

        // Show export buttons again
        exportSection.style.display = 'block';
    });
}
