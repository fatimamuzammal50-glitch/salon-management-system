
const customerForm = document.getElementById("customerForm");
const customerList = document.getElementById("customerList");

customerForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();

    try {
        const response = await fetch("/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name: name, phone: phone })
        });

        const result = await response.json();
        alert(result.message);

        if (response.ok) {
            const row = document.createElement("tr");
            const nameCell = document.createElement("td");
            const phoneCell = document.createElement("td");

            nameCell.textContent = name;
            phoneCell.textContent = phone;

            row.appendChild(nameCell);
            row.appendChild(phoneCell);
            customerList.appendChild(row);

            customerForm.reset();
        }
    } catch (error) {
        alert("Unable to connect to the server.");
    }
});

const feedbackForm = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");

feedbackForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("feedbackName").value.trim();
    const rating = document.getElementById("rating").value;
    const comment = document.getElementById("comment").value.trim();

    const customers = customerList.querySelectorAll("tr");
    let found = false;

    customers.forEach(function(row) {
        if (row.cells[0].textContent.toLowerCase() === name.toLowerCase()) {
            found = true;
        }
    });

    if (!found) {
        alert("Customer not found. Please register first.");
        return;
    }

    const row = document.createElement("tr");

    [name, rating + "/5", comment].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    feedbackList.appendChild(row);
    feedbackForm.reset();

    alert("Feedback saved successfully!");
});

const historyForm = document.getElementById("historyForm");
const historyList = document.getElementById("historyList");

historyForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("historyName").value.trim();
    const service = document.getElementById("completedService").value;

    const customers = customerList.querySelectorAll("tr");
    let found = false;

    customers.forEach(function(row) {
        if (row.cells[0].textContent.toLowerCase() === name.toLowerCase()) {
            found = true;
        }
    });

    if (!found) {
        alert("Customer not found. Please register first.");
        return;
    }

    const row = document.createElement("tr");

    [name, service].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    historyList.appendChild(row);
    historyForm.reset();

    alert("Visit history updated successfully!");
});

const loyaltyForm = document.getElementById("loyaltyForm");
const loyaltyList = document.getElementById("loyaltyList");
const loyaltyPoints = {};

loyaltyForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("loyaltyName").value.trim();
    const bill = Number(document.getElementById("billAmount").value);
    const redeem = document.getElementById("redeemPoints").value;

    const customers = customerList.querySelectorAll("tr");
    let found = false;

    customers.forEach(function(row) {
        if (row.cells[0].textContent.toLowerCase() === name.toLowerCase()) {
            found = true;
        }
    });

    if (!found) {
        alert("Customer not found. Please register first.");
        return;
    }

    if (bill < 0 || !Number.isInteger(bill)) {
        alert("Enter a valid bill amount.");
        return;
    }

    if (loyaltyPoints[name] === undefined) {
        loyaltyPoints[name] = 0;
    }

    const earned = Math.floor(bill / 500) * 10;
    loyaltyPoints[name] += earned;

    let discount = 0;

    if (redeem === "yes") {
        if (loyaltyPoints[name] >= 50) {
            loyaltyPoints[name] -= 50;
            discount = 200;
        } else {
            alert("Not enough points to redeem.");
        }
    }

    const total = loyaltyPoints[name];
    const membership = total >= 100 ? "Gold Member" : "Regular Member";

    let row = document.getElementById("loyalty-" + name);

    if (!row) {
        row = document.createElement("tr");
        row.id = "loyalty-" + name;

        for (let i = 0; i < 5; i++) {
            row.appendChild(document.createElement("td"));
        }

        loyaltyList.appendChild(row);
    }

    row.cells[0].textContent = name;
    row.cells[1].textContent = earned;
    row.cells[2].textContent = total;
    row.cells[3].textContent = membership;
    row.cells[4].textContent = "Rs. " + discount;

    loyaltyForm.reset();

    alert("Points earned: " + earned +
        "\nTotal points: " + total +
        "\nMembership: " + membership +
        "\nDiscount: Rs. " + discount);
});

const recommendationForm = document.getElementById("recommendationForm");
const recommendationResult = document.getElementById("recommendationResult");

recommendationForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("recommendationName").value.trim();
    const customers = customerList.querySelectorAll("tr");
    const visits = historyList.querySelectorAll("tr");

    let found = false;

    customers.forEach(function(row) {
        if (row.cells[0].textContent.toLowerCase() === name.toLowerCase()) {
            found = true;
        }
    });

    if (!found) {
        alert("Customer not found. Please register first.");
        return;
    }

    const serviceCount = {};

    visits.forEach(function(row) {
        if (row.cells[0].textContent.toLowerCase() === name.toLowerCase()) {
            const service = row.cells[1].textContent;
            serviceCount[service] = (serviceCount[service] || 0) + 1;
        }
    });

    let result = [];

    if (Object.keys(serviceCount).length === 0) {
        result = ["Haircut", "Facial"];
    } else {
        const highest = Math.max(...Object.values(serviceCount));

        for (let service in serviceCount) {
            if (serviceCount[service] === highest) {
                result.push(service);
            }
        }
    }

    recommendationResult.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Recommended Services";
    recommendationResult.appendChild(heading);

    result.forEach(function(service) {
        const item = document.createElement("p");
        item.textContent = service;
        recommendationResult.appendChild(item);
    });

    alert("Service recommendations generated successfully!");
});

const serviceForm = document.getElementById("serviceForm");
const serviceList = document.getElementById("serviceList");

serviceForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("serviceName").value.trim();
    const price = Number(document.getElementById("servicePrice").value);

    if (!name || price <= 0 || !Number.isFinite(price)) {
        alert("Please enter a valid service and price.");
        return;
    }

    let exists = false;

    serviceList.querySelectorAll("tr").forEach(function(row) {
        if (row.cells[0].textContent.toLowerCase() === name.toLowerCase()) {
            exists = true;
        }
    });

    if (exists) {
        alert("This service already exists.");
        return;
    }

    const row = document.createElement("tr");

    [name, price].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    serviceList.appendChild(row);
    serviceForm.reset();

    alert("Service added successfully!");
});

const packageForm = document.getElementById("packageForm");
const packageList = document.getElementById("packageList");

packageForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("packageName").value.trim();
    const price = Number(document.getElementById("packagePrice").value);
    const services = document.getElementById("packageServices").value.trim();

    if (!name || !services || price <= 0 || !Number.isFinite(price)) {
        alert("Enter valid package details.");
        return;
    }

    let exists = false;

    packageList.querySelectorAll("tr").forEach(function(row) {
        if (row.cells[0].textContent.toLowerCase() === name.toLowerCase()) {
            exists = true;
        }
    });

    if (exists) {
        alert("This package already exists.");
        return;
    }

    const row = document.createElement("tr");

    [name, price, services].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    packageList.appendChild(row);
    packageForm.reset();

    alert("Beauty package added successfully!");
});

const discountForm = document.getElementById("discountForm");
const discountList = document.getElementById("discountList");

discountForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("discountName").value.trim();
    const percentage = Number(document.getElementById("discountPercentage").value);
    const description = document.getElementById("discountDescription").value.trim();

    if (!name || percentage < 1 || percentage > 100) {
        alert("Enter valid discount details.");
        return;
    }

    const row = document.createElement("tr");

    [name, percentage + "%", description].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    discountList.appendChild(row);
    discountForm.reset();
});

const birthdayForm = document.getElementById("birthdayForm");
const birthdayList = document.getElementById("birthdayList");

birthdayForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("birthdayName").value.trim();
    const date = document.getElementById("birthdayDate").value;
    const discount = Number(document.getElementById("birthdayDiscount").value);

    if (!name || !date || discount < 1 || discount > 100) {
        alert("Enter valid birthday offer details.");
        return;
    }

    const row = document.createElement("tr");

    [name, date, discount + "%"].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    birthdayList.appendChild(row);
    birthdayForm.reset();
});

const inventoryForm = document.getElementById("inventoryForm");
const inventoryList = document.getElementById("inventoryList");

inventoryForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("itemName").value.trim();
    const quantity = Number(document.getElementById("itemQuantity").value);
    const price = Number(document.getElementById("itemPrice").value);

    if (!name || quantity < 1 || price < 1) {
        alert("Enter valid inventory details.");
        return;
    }

    const row = document.createElement("tr");

    [name, quantity, price, quantity * price].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    inventoryList.appendChild(row);
    inventoryForm.reset();
});

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const calculateProfit = document.getElementById("calculateProfit");

let totalExpenses = 0;

expenseForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("expenseName").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);

    if (!name || amount <= 0 || !Number.isFinite(amount)) {
        alert("Enter a valid expense amount.");
        return;
    }

    totalExpenses += amount;

    const row = document.createElement("tr");

    [name, amount].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    expenseList.appendChild(row);
    expenseForm.reset();
});

calculateProfit.addEventListener("click", function() {
    const income = Number(document.getElementById("totalIncome").value);

    if (income < 0 || !Number.isFinite(income)) {
        alert("Enter a valid income amount.");
        return;
    }

    const profit = income - totalExpenses;

    document.getElementById("profitResult").textContent =
        "Net Profit: Rs. " + profit;
});

const appointmentForm = document.getElementById("appointmentForm");
const appointmentList = document.getElementById("appointmentList");

appointmentForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("appointmentName").value.trim();
    const service = document.getElementById("appointmentService").value;
    const date = document.getElementById("appointmentDate").value;
    const time = document.getElementById("appointmentTime").value;

    const row = document.createElement("tr");

    [name, service, date, time].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    appointmentList.appendChild(row);
    appointmentForm.reset();
});

const cancellationForm = document.getElementById("cancellationForm");
const cancellationList = document.getElementById("cancellationList");

cancellationForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("cancelName").value.trim();
    const date = document.getElementById("cancelDate").value;
    const status = document.getElementById("appointmentStatus").value;

    const row = document.createElement("tr");

    [name, date, status].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    cancellationList.appendChild(row);
    cancellationForm.reset();
});

const queueForm = document.getElementById("queueForm");
const queueList = document.getElementById("queueList");

let queueNumber = 1;

queueForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("queueName").value.trim();
    const service = document.getElementById("queueService").value;

    const row = document.createElement("tr");

    [queueNumber, name, service, "Waiting"].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    queueList.appendChild(row);
    queueNumber++;

    queueForm.reset();
});

const performanceForm = document.getElementById("performanceForm");
const performanceList = document.getElementById("performanceList");

performanceForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("beauticianName").value;
    const services = Number(document.getElementById("completedServices").value);
    const rating = Number(document.getElementById("staffRating").value);

    if (rating < 1 || rating > 5 || services < 0) {
        alert("Enter valid performance details.");
        return;
    }

    const row = document.createElement("tr");

    [name, services, rating + "/5"].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    performanceList.appendChild(row);
    performanceForm.reset();
});

const availabilityForm = document.getElementById("availabilityForm");
const availabilityList = document.getElementById("availabilityList");

availabilityForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("availabilityName").value;
    const availability = document.getElementById("staffAvailability").value;
    const workload = Number(document.getElementById("staffWorkload").value);

    if (workload < 0) {
        alert("Enter a valid workload.");
        return;
    }

    const row = document.createElement("tr");

    [name, availability, workload].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    availabilityList.appendChild(row);
    availabilityForm.reset();
});

const incentiveForm = document.getElementById("incentiveForm");
const incentiveList = document.getElementById("incentiveList");

incentiveForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("incentiveName").value;
    const services = Number(document.getElementById("incentiveServices").value);
    const amount = Number(document.getElementById("incentiveAmount").value);

    if (services < 0 || amount < 0) {
        alert("Enter valid incentive details.");
        return;
    }

    const row = document.createElement("tr");

    [name, services, amount].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    incentiveList.appendChild(row);
    incentiveForm.reset();
});

const attendanceForm = document.getElementById("attendanceForm");
const attendanceList = document.getElementById("attendanceList");

attendanceForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("attendanceName").value;
    const date = document.getElementById("attendanceDate").value;
    const status = document.getElementById("attendanceStatus").value;

    const row = document.createElement("tr");

    [name, date, status].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    attendanceList.appendChild(row);
    attendanceForm.reset();
});

const billingForm = document.getElementById("billingForm");
const billingList = document.getElementById("billingList");

const servicePrices = {
    "Haircut": 500,
    "Facial": 1500,
    "Hair Styling": 1000,
    "Makeup": 3000
};

billingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("billingName").value.trim();
    const service = document.getElementById("billingService").value;
    const payment = document.getElementById("paymentMethod").value;

    const amount = servicePrices[service];

    if (!name || amount === undefined) {
        alert("Enter valid billing details.");
        return;
    }

    const row = document.createElement("tr");

    [name, service, amount, payment].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    billingList.appendChild(row);
    billingForm.reset();
});
