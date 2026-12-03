(function () {
  "use strict";

  var STORAGE_KEY = "budjii";

  // Reset hook: clear saved data when ?reset=1 is present, then clean the URL.
  var params = new URLSearchParams(location.search);
  if (params.get("reset") === "1") {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, "", location.pathname);
  }

  var SAMPLE_DATA = {
    budget: 5000,
    categories: [
      { id: "needs", name: "Needs", share: 50, allocated: 2500, spent: 0 },
      { id: "daily", name: "Daily Expenses", share: 40, allocated: 2000, spent: 150 },
      { id: "emergency", name: "Emergency", share: 10, allocated: 500, spent: 0 }
    ],
    expenses: [
      { id: 1, label: "Snacks", category: "Daily Expenses", amount: 150 }
    ]
  };

  function formatRupees(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function renderSampleView(data) {
    var totalSpent = data.expenses.reduce(function (sum, item) {
      return sum + item.amount;
    }, 0);
    var remainingBalance = data.budget - totalSpent;

    document.getElementById("total-budget").textContent = formatRupees(data.budget);
    document.getElementById("total-spent").textContent = formatRupees(totalSpent);
    document.getElementById("remaining-balance").textContent = formatRupees(remainingBalance);

    var categoryList = document.getElementById("category-list");
    categoryList.innerHTML = "";
    data.categories.forEach(function (cat) {
      var remaining = cat.allocated - cat.spent;
      var pctLeft = cat.allocated > 0 ? Math.max(0, Math.min(100, (remaining / cat.allocated) * 100)) : 0;

      var card = document.createElement("div");
      card.className = "category-card";

      var top = document.createElement("div");
      top.className = "category-top";

      var nameEl = document.createElement("span");
      nameEl.className = "category-name";
      nameEl.textContent = cat.name;

      var shareEl = document.createElement("span");
      shareEl.className = "category-share";
      shareEl.textContent = cat.share + "%";

      top.appendChild(nameEl);
      top.appendChild(shareEl);

      var amounts = document.createElement("div");
      amounts.className = "category-amounts";

      var remEl = document.createElement("strong");
      remEl.className = "category-remaining";
      remEl.textContent = formatRupees(remaining);

      var allocEl = document.createElement("span");
      allocEl.className = "category-budget";
      allocEl.textContent = "of " + formatRupees(cat.allocated);

      amounts.appendChild(remEl);
      amounts.appendChild(allocEl);

      var track = document.createElement("div");
      track.className = "progress-track";

      var fill = document.createElement("div");
      fill.className = "progress-fill " + cat.id;
      fill.style.width = pctLeft + "%";

      track.appendChild(fill);
      card.appendChild(top);
      card.appendChild(amounts);
      card.appendChild(track);
      categoryList.appendChild(card);
    });

    var expenseList = document.getElementById("expense-list");
    expenseList.innerHTML = "";
    data.expenses.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "expense-item";

      var info = document.createElement("div");
      info.className = "expense-info";

      var title = document.createElement("span");
      title.className = "expense-title";
      title.textContent = item.label;

      var cat = document.createElement("span");
      cat.className = "expense-category";
      cat.textContent = item.category;

      info.appendChild(title);
      info.appendChild(cat);

      var amt = document.createElement("strong");
      amt.className = "expense-amount";
      amt.textContent = formatRupees(item.amount);

      li.appendChild(info);
      li.appendChild(amt);
      expenseList.appendChild(li);
    });
  }

  renderSampleView(SAMPLE_DATA);
})();
