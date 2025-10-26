let currency = '₹';

// Load saved data from browser storage or use defaults
const savedData = localStorage.getItem('budgetData');
const data = savedData ? JSON.parse(savedData) : {
  income: [
    { name: 'Realtor income', planned: 10600, actual: 10600 }
  ],
  bills: [
    { name: 'Apartment', planned: 2300, actual: 2300, checked: true },
    { name: 'Internet', planned: 85, actual: 85, checked: true },
    { name: 'Electricity', planned: 190, actual: 190, checked: true },
    { name: 'Water', planned: 50, actual: 50, checked: true },
    { name: 'Netflix', planned: 18.5, actual: 18.5, checked: true },
    { name: 'Gym membership', planned: 45, actual: 45, checked: true },
    { name: 'Car insurance', planned: 140, actual: 140, checked: true }
  ],
  expenses: [
    { name: 'Scooty', planned: 0, actual: 0, checked: false },
    { name: 'Fuel', planned: 0, actual: 0, checked: false },
    { name: 'Rent', planned: 0, actual: 0, checked: false },
    { name: 'Electricity and maintain', planned: 0, actual: 0, checked: false },
    { name: 'Groceries and Dmart', planned: 0, actual: 0, checked: false },
    { name: 'Entertainment (Movies)', planned: 0, actual: 0, checked: false },
    { name: 'Miscellaneous', planned: 0, actual: 0, checked: false },
    { name: 'Swiggy/Zomato', planned: 0, actual: 0, checked: false },
    { name: 'Personal care', planned: 0, actual: 0, checked: false },
    { name: 'Breakfast', planned: 0, actual: 0, checked: false },
    { name: 'Wifi', planned: 0, actual: 0, checked: false },
    { name: 'Mobile Recharge', planned: 0, actual: 0, checked: false },
    { name: 'Netflix, Amazon', planned: 0, actual: 0, checked: false }
  ],
  savings: [
    { name: 'Retirement account', planned: 600, actual: 600, checked: true },
    { name: 'Emergencies', planned: 800, actual: 800, checked: true },
    { name: 'Vacation to the US', planned: 350, actual: 350, checked: true },
    { name: 'Savings account', planned: 2820, actual: 2820, checked: true }
  ],
  debt: [
    { name: 'Car lease', planned: 420, actual: 420, checked: true },
    { name: 'Credit card', planned: 315, actual: 315, checked: true },
    { name: 'Business loan', planned: 120, actual: 120, checked: true }
  ]
};

// Load saved currency and dates
const savedCurrency = localStorage.getItem('budgetCurrency');
if (savedCurrency) currency = savedCurrency;

const savedStartDate = localStorage.getItem('budgetStartDate');
const savedEndDate = localStorage.getItem('budgetEndDate');

// Save data to browser storage
function saveData() {
  localStorage.setItem('budgetData', JSON.stringify(data));
  localStorage.setItem('budgetCurrency', currency);
  localStorage.setItem('budgetStartDate', document.getElementById('startDate').value);
  localStorage.setItem('budgetEndDate', document.getElementById('endDate').value);
  
  // Show save confirmation
  const saveIndicator = document.getElementById('saveIndicator');
  if (saveIndicator) {
    saveIndicator.style.display = 'block';
    setTimeout(() => {
      saveIndicator.style.display = 'none';
    }, 1000);
  }
}

// Clear all saved data
function clearAllData() {
  if (confirm('Are you sure you want to clear all saved data? This cannot be undone!')) {
    localStorage.removeItem('budgetData');
    localStorage.removeItem('budgetCurrency');
    localStorage.removeItem('budgetStartDate');
    localStorage.removeItem('budgetEndDate');
    alert('All data cleared! Refreshing page...');
    location.reload();
  }
}

function formatCurrency(amount) {
  return currency + amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calculateTotal(category, field) {
  return data[category].reduce((sum, item) => sum + (item[field] || 0), 0);
}

function updateMonth() {
  const startDate = document.getElementById('startDate').value;
  if (startDate) {
    const date = new Date(startDate);
    const monthNames = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
    document.getElementById('monthName').textContent = monthNames[date.getMonth()];
  }
  saveData();
}

function updateAll() {
  currency = document.getElementById('currency').value;
  
  const totalIncome = calculateTotal('income', 'actual');
  const totalExpenses = calculateTotal('expenses', 'actual');
  const totalBills = calculateTotal('bills', 'actual');
  const totalSavings = calculateTotal('savings', 'actual');
  const totalDebt = calculateTotal('debt', 'actual');
  const leftAmount = totalIncome - totalExpenses - totalBills - totalSavings - totalDebt;
  
  document.getElementById('summaryIncome').textContent = formatCurrency(totalIncome);
  document.getElementById('summaryExpenses').textContent = formatCurrency(totalExpenses);
  document.getElementById('summaryBills').textContent = formatCurrency(totalBills);
  document.getElementById('summarySavings').textContent = formatCurrency(totalSavings);
  document.getElementById('summaryDebt').textContent = formatCurrency(totalDebt);
  
  document.getElementById('foIncomePlanned').textContent = formatCurrency(calculateTotal('income', 'planned'));
  document.getElementById('foIncomeActual').textContent = formatCurrency(totalIncome);
  document.getElementById('foExpensesPlanned').textContent = formatCurrency(calculateTotal('expenses', 'planned'));
  document.getElementById('foExpensesActual').textContent = formatCurrency(totalExpenses);
  document.getElementById('foBillsPlanned').textContent = formatCurrency(calculateTotal('bills', 'planned'));
  document.getElementById('foBillsActual').textContent = formatCurrency(totalBills);
  document.getElementById('foSavingsPlanned').textContent = formatCurrency(calculateTotal('savings', 'planned'));
  document.getElementById('foSavingsActual').textContent = formatCurrency(totalSavings);
  document.getElementById('foDebtPlanned').textContent = formatCurrency(calculateTotal('debt', 'planned'));
  document.getElementById('foDebtActual').textContent = formatCurrency(totalDebt);
  document.getElementById('foLeftPlanned').textContent = formatCurrency(leftAmount);
  document.getElementById('foLeftActual').textContent = formatCurrency(leftAmount);
  document.getElementById('amountLeft').textContent = formatCurrency(leftAmount);
  
  updateCashFlow(totalIncome, totalExpenses, totalBills, totalSavings, totalDebt);
  renderTable('income', 'incomeTable', false);
  renderTable('bills', 'billsTable', true);
  renderTable('expenses', 'expensesTable', true);
  renderTable('savings', 'savingsTable', true);
  renderTable('debt', 'debtTable', true);
  
  saveData();
}

function updateCashFlow(totalIncome, totalExpenses, totalBills, totalSavings, totalDebt) {
  const categories = [
    { name: 'Expenses', value: totalExpenses },
    { name: 'Bills', value: totalBills },
    { name: 'Savings', value: totalSavings },
    { name: 'Debt', value: totalDebt }
  ];
  
  let html = '';
  categories.forEach(cat => {
    const width = (cat.value / totalIncome * 100) || 0;
    html += `
      <div class="chart-item">
        <div class="chart-label">
          <span>${cat.name}</span>
          <span>${formatCurrency(cat.value)}</span>
        </div>
        <div class="chart-bars">
          <div class="chart-bar planned" style="width: ${width}%"></div>
          <div class="chart-bar actual" style="width: ${width}%"></div>
        </div>
      </div>
    `;
  });
  document.getElementById('cashFlow').innerHTML = html;
}

function renderTable(category, tableId, hasProgress) {
  const tbody = document.getElementById(tableId);
  const items = data[category];
  
  let html = items.map((item, idx) => {
    const progress = item.planned > 0 ? ((item.actual / item.planned) * 100).toFixed(2) + '%' : '100.00%';
    const checkbox = hasProgress ? `
      <div class="item-row">
        <input type="checkbox" ${item.checked ? 'checked' : ''} 
          onchange="data.${category}[${idx}].checked = this.checked; updateAll()">
        <span>${item.name}</span>
      </div>
    ` : item.name;
    
    return `
      <tr>
        <td>${checkbox}</td>
        <td><input type="number" value="${item.planned}" 
          onchange="data.${category}[${idx}].planned = parseFloat(this.value) || 0; updateAll()"></td>
        <td><input type="number" value="${item.actual}" 
          onchange="data.${category}[${idx}].actual = parseFloat(this.value) || 0; updateAll()"></td>
        ${hasProgress ? `<td>${progress}</td>` : ''}
      </tr>
    `;
  }).join('');
  
  const totalPlanned = calculateTotal(category, 'planned');
  const totalActual = calculateTotal(category, 'actual');
  const totalProgress = totalPlanned > 0 ? ((totalActual / totalPlanned) * 100).toFixed(2) + '%' : '100.00%';
  
  html += `
    <tr class="total-row">
      <td>TOTAL</td>
      <td>${formatCurrency(totalPlanned)}</td>
      <td>${formatCurrency(totalActual)}</td>
      ${hasProgress ? `<td>${totalProgress}</td>` : ''}
    </tr>
  `;
  
  tbody.innerHTML = html;
}

// Load saved dates on startup
if (savedStartDate) document.getElementById('startDate').value = savedStartDate;
if (savedEndDate) document.getElementById('endDate').value = savedEndDate;
if (savedCurrency) document.getElementById('currency').value = savedCurrency;

// Initialize
updateAll();
updateMonth();