// State Management
let expenses = JSON.parse(localStorage.getItem('web_expenses')) || [];

// DOM Elements
const expenseForm = document.getElementById('expense-form');
const expenseName = document.getElementById('expense-name');
const expenseAmount = document.getElementById('expense-amount');
const expenseCategory = document.getElementById('expense-category');
const expenseList = document.getElementById('expense-list');
const totalAmount = document.getElementById('total-amount');

// Functions
function updateUI() {
    // Clear list interface
    expenseList.innerHTML = '';
    
    let total = 0;

    expenses.forEach((expense) => {
        total += expense.amount;

        const li = document.createElement('li');
        li.classList.add('expense-item');
        li.innerHTML = `
            <div class="expense-info">
                <span class="expense-title">${expense.name}</span>
                <span class="expense-tag">${expense.category}</span>
            </div>
            <div class="expense-meta">
                <span class="expense-val">$${expense.amount.toFixed(2)}</span>
                <button class="btn-delete" onclick="deleteExpense(${expense.id})">×</button>
            </div>
        `;
        expenseList.appendChild(li);
    });

    // Update total dashboard
    totalAmount.innerText = `$${total.toFixed(2)}`;
    
    // Sync with browser storage
    localStorage.setItem('web_expenses', JSON.stringify(expenses));
}

function addExpense(e) {
    e.preventDefault();

    const newExpense = {
        id: Date.now(),
        name: expenseName.value.trim(),
        amount: parseFloat(expenseAmount.value),
        category: expenseCategory.value
    };

    expenses.push(newExpense);
    updateUI();

    // Reset inputs
    expenseForm.reset();
}

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    updateUI();
}

// Event Listeners
expenseForm.addEventListener('submit', addExpense);

// Initial Load
updateUI();
