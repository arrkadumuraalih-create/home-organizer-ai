
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task + " ";

    let btn = document.createElement("button");
    btn.textContent = "Done";
    btn.onclick = function() {
        li.remove();
    };

    li.appendChild(btn);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function addShopping() {
    let input = document.getElementById("shopInput");
    let item = input.value.trim();

    if (item === "") {
        alert("Please enter an item!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = item;

    document.getElementById("shopList").appendChild(li);
    input.value = "";
}

function getSuggestion() {
    let tips = [
        "Keep frequently used items in accessible places.",
        "Organize your kitchen items by category.",
        "Prepare your shopping list before going to the store.",
        "Create a daily cleaning schedule.",
        "Keep your study area neat and organized."
    ];

    let random = Math.floor(Math.random() * tips.length);

    document.getElementById("suggestion").textContent =
        tips[random];
}
