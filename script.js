let totalExpense = 0;

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = document.getElementById("expenseAmount").value;
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || amount === "" || category === "") {
        alert("Please fill all fields");
        return;
    }

    const expenseList = document.getElementById("expenseList");

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${name} (${category}) - ₹${amount}</span>
        <button class="delete-btn" onclick="deleteExpense(this, ${amount})">
            Delete
        </button>
    `;

    expenseList.appendChild(li);

    totalExpense += Number(amount);
    document.getElementById("totalAmount").innerText = totalExpense;

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";
}

function deleteExpense(button, amount) {
    button.parentElement.remove();
    totalExpense -= Number(amount);
    document.getElementById("totalAmount").innerText = totalExpense;
}
