const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const listEl = document.getElementById('list');
const textEl = document.getElementById('text');
const amountEl = document.getElementById('amount');
const addBtn = document.getElementById('add-btn');
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
function showTransactions() {
    listEl.innerHTML = "";
    let total = 0;
    let income = 0;
    let expense = 0;
    for (let i = 0; i < transactions.length; i++) {
        const t = transactions[i];
        const li = document.createElement('li');
        if (t.amount > 0) {
            li.classList.add('plus');
            income += t.amount;
            total += t.amount;
        } else {
            li.classList.add('minus');
            expense += Math.abs(t.amount);
            total += t.amount;
        }
        li.innerHTML = `
            ${t.text} <span>${t.amount > 0 ? '+' : '-'}₹${Math.abs(t.amount)}</span>
            <button onclick="deleteTransaction(${t.id})">✖</button>
        `;
        listEl.appendChild(li);
    }
    balanceEl.textContent = `₹${total}`;
    incomeEl.textContent = `₹${income}`;
    expenseEl.textContent = `₹${expense}`;
}
function addTransaction() {
    const text = textEl.value.trim();
    const amount = Number(amountEl.value.trim());
    if (text === "" || isNaN(amount) || amount === 0) {
        alert("Please enter text and a valid amount");
        return;
    }
    const newTransaction = {
        id: Date.now(),
        text: text,
        amount: amount
    };
    transactions.push(newTransaction);
    saveTransactions();
    showTransactions();
    textEl.value = "";
    amountEl.value = "";
}
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveTransactions();
    showTransactions();
}
function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}
addBtn.addEventListener('click', addTransaction);
showTransactions();
