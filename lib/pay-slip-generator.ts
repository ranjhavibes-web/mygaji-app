/**
 * Pay Slip Generator for MyGaji
 * Generates professional PDF pay slips based on work entries and salary calculations
 */

import { MonthlySummary, formatCurrency, formatHours } from './salary-calculator';

export interface PaySlipData {
  employeeName: string;
  employeeID?: string;
  month: string;
  summary: MonthlySummary;
  hourlyRate: number;
  companyName?: string;
  companyAddress?: string;
}

/**
 * Generate HTML content for pay slip (can be converted to PDF)
 */
export function generatePaySlipHTML(data: PaySlipData): string {
  const monthDate = new Date(`${data.month}-01`);
  const monthName = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Arial', sans-serif;
            background-color: #f5f5f5;
            padding: 20px;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background-color: white;
            padding: 40px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 3px solid #002366;
            padding-bottom: 20px;
        }
        .header h1 {
            color: #002366;
            font-size: 28px;
            margin-bottom: 5px;
        }
        .header p {
            color: #666;
            font-size: 14px;
        }
        .company-info {
            margin-bottom: 30px;
            font-size: 13px;
            color: #333;
        }
        .employee-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
            padding: 15px;
            background-color: #f9f9f9;
            border-radius: 5px;
        }
        .info-section {
            flex: 1;
        }
        .info-label {
            color: #666;
            font-size: 12px;
            margin-bottom: 3px;
        }
        .info-value {
            color: #333;
            font-size: 14px;
            font-weight: bold;
        }
        .salary-table {
            width: 100%;
            margin-bottom: 20px;
            border-collapse: collapse;
        }
        .salary-table th {
            background-color: #002366;
            color: white;
            padding: 12px;
            text-align: left;
            font-size: 13px;
            font-weight: bold;
        }
        .salary-table td {
            padding: 12px;
            border-bottom: 1px solid #ddd;
            font-size: 13px;
        }
        .salary-table tr:nth-child(even) {
            background-color: #f9f9f9;
        }
        .amount {
            text-align: right;
            font-weight: bold;
        }
        .summary-section {
            margin-top: 30px;
            padding: 20px;
            background-color: #f0f4f8;
            border-left: 4px solid #50C878;
            border-radius: 5px;
        }
        .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            font-size: 14px;
        }
        .summary-label {
            color: #333;
        }
        .summary-value {
            font-weight: bold;
            color: #002366;
        }
        .total-row {
            display: flex;
            justify-content: space-between;
            padding-top: 10px;
            border-top: 2px solid #50C878;
            margin-top: 10px;
            font-size: 16px;
            font-weight: bold;
        }
        .total-value {
            color: #50C878;
        }
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 40px;
        }
        .signature-box {
            width: 30%;
            text-align: center;
        }
        .signature-line {
            border-top: 1px solid #333;
            margin-top: 40px;
            padding-top: 5px;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>PAY SLIP</h1>
            <p>${monthName}</p>
        </div>

        ${
          data.companyName
            ? `
        <div class="company-info">
            <p><strong>${data.companyName}</strong></p>
            ${data.companyAddress ? `<p>${data.companyAddress}</p>` : ''}
        </div>
        `
            : ''
        }

        <div class="employee-info">
            <div class="info-section">
                <div class="info-label">Employee Name</div>
                <div class="info-value">${data.employeeName}</div>
            </div>
            ${
              data.employeeID
                ? `
            <div class="info-section">
                <div class="info-label">Employee ID</div>
                <div class="info-value">${data.employeeID}</div>
            </div>
            `
                : ''
            }
            <div class="info-section">
                <div class="info-label">Hourly Rate</div>
                <div class="info-value">${formatCurrency(data.hourlyRate)}</div>
            </div>
        </div>

        <table class="salary-table">
            <thead>
                <tr>
                    <th>Work Type</th>
                    <th style="text-align: right;">Hours</th>
                    <th style="text-align: right;">Multiplier</th>
                    <th style="text-align: right;">Earnings</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Normal Day</td>
                    <td class="amount">${formatHours(data.summary.normalHours)}</td>
                    <td class="amount">1.0x</td>
                    <td class="amount">${formatCurrency(data.summary.normalEarnings)}</td>
                </tr>
                <tr>
                    <td>Rest Day (2.0x OT)</td>
                    <td class="amount">${formatHours(data.summary.restDayHours)}</td>
                    <td class="amount">2.0x</td>
                    <td class="amount">${formatCurrency(data.summary.restDayEarnings)}</td>
                </tr>
                <tr>
                    <td>Public Holiday (3.0x OT)</td>
                    <td class="amount">${formatHours(data.summary.publicHolidayHours)}</td>
                    <td class="amount">3.0x</td>
                    <td class="amount">${formatCurrency(data.summary.publicHolidayEarnings)}</td>
                </tr>
            </tbody>
        </table>

        <div class="summary-section">
            <div class="summary-row">
                <span class="summary-label">Total Hours Worked:</span>
                <span class="summary-value">${formatHours(data.summary.totalHours)}</span>
            </div>
            <div class="total-row">
                <span>Total Earnings:</span>
                <span class="total-value">${formatCurrency(data.summary.totalEarnings)}</span>
            </div>
        </div>

        <div class="signature-section">
            <div class="signature-box">
                <div class="signature-line">Employee Signature</div>
            </div>
            <div class="signature-box">
                <div class="signature-line">Employer Signature</div>
            </div>
        </div>

        <div class="footer">
            <p>This pay slip is generated by MyGaji - Salary Tracker</p>
            <p>Calculations based on Malaysian Employment Act 1955</p>
            <p>Generated on ${new Date().toLocaleDateString()}</p>
        </div>
    </div>
</body>
</html>
  `;

  return html;
}

/**
 * Generate CSV format pay slip data
 */
export function generatePaySlipCSV(data: PaySlipData): string {
  const lines = [
    'MyGaji - Pay Slip',
    `Month,${data.month}`,
    `Employee Name,${data.employeeName}`,
    ...(data.employeeID ? [`Employee ID,${data.employeeID}`] : []),
    `Hourly Rate,${data.hourlyRate}`,
    '',
    'Work Type,Hours,Multiplier,Earnings',
    `Normal Day,${data.summary.normalHours.toFixed(2)},1.0x,${data.summary.normalEarnings.toFixed(2)}`,
    `Rest Day,${data.summary.restDayHours.toFixed(2)},2.0x,${data.summary.restDayEarnings.toFixed(2)}`,
    `Public Holiday,${data.summary.publicHolidayHours.toFixed(2)},3.0x,${data.summary.publicHolidayEarnings.toFixed(2)}`,
    '',
    `Total Hours,${data.summary.totalHours.toFixed(2)}`,
    `Total Earnings,${data.summary.totalEarnings.toFixed(2)}`,
    '',
    'Based on Malaysian Employment Act 1955',
    `Generated on,${new Date().toLocaleString()}`,
  ];

  return lines.join('\n');
}

/**
 * Generate JSON format pay slip data
 */
export function generatePaySlipJSON(data: PaySlipData): string {
  const paySlip = {
    type: 'MyGaji Pay Slip',
    month: data.month,
    employee: {
      name: data.employeeName,
      id: data.employeeID || null,
    },
    company: {
      name: data.companyName || null,
      address: data.companyAddress || null,
    },
    hourlyRate: data.hourlyRate,
    breakdown: {
      normalDay: {
        hours: data.summary.normalHours,
        multiplier: 1.0,
        earnings: data.summary.normalEarnings,
      },
      restDay: {
        hours: data.summary.restDayHours,
        multiplier: 2.0,
        earnings: data.summary.restDayEarnings,
      },
      publicHoliday: {
        hours: data.summary.publicHolidayHours,
        multiplier: 3.0,
        earnings: data.summary.publicHolidayEarnings,
      },
    },
    summary: {
      totalHours: data.summary.totalHours,
      totalEarnings: data.summary.totalEarnings,
    },
    generatedAt: new Date().toISOString(),
    legalBasis: 'Malaysian Employment Act 1955',
  };

  return JSON.stringify(paySlip, null, 2);
}
