
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    let chart;

    function toggleDarkMode() {
        document.body.classList.toggle("dark");
    }

    function displayExpenses() {
        let selectedMonth = document.getElementById("filterMonth").value;
        let list = document.getElementById("list");
        let total = document.getElementById("total");

        list.innerHTML = "";
        let sum = 0;

        let filtered = expenses.filter(item => {
            if (!selectedMonth) return true;
            return item.date.startsWith(selectedMonth);
        });

        filtered.forEach((item, index) => {
            sum += Number(item.amount);

            list.innerHTML += `
                <div class="item">
                    <span>${item.name} (${item.category}) - ₹${item.amount}</span>
                    <span class="delete" onclick="deleteExpense(${index})">X</span>
                </div>
            `;
        });

        total.innerText = "Total: ₹" + sum;

        updateChart(filtered);
        localStorage.setItem("expenses", JSON.stringify(expenses));
    }

    function addExpense() {
        let name = document.getElementById("name").value;
        let amount = document.getElementById("amount").value;
        let category = document.getElementById("category").value;

        if (name === "" || amount === "" || category === "") {
            alert("Please fill all fields!");
            return;
        }

        let date = new Date().toISOString().substring(0, 7);

        expenses.push({ name, amount, category, date });
        displayExpenses();

        document.getElementById("name").value = "";
        document.getElementById("amount").value = "";
        document.getElementById("category").value = "";
    }

    function deleteExpense(index) {
        expenses.splice(index, 1);
        displayExpenses();
    }

    function updateChart(data) {
        let categories = {};
        data.forEach(item => {
            categories[item.category] = (categories[item.category] || 0) + Number(item.amount);
        });

        let labels = Object.keys(categories);
        let values = Object.values(categories);

        let ctx = document.getElementById("chart");

        if (chart) chart.destroy();

        chart = new Chart(ctx, {
            type: "pie",
            data: {
                labels: labels,
                datasets: [{
                    data: values
                }]
            }
        });
    }

    displayExpenses();