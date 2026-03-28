const items = [];

function addItem() {
    const item = document.getElementById('item').value.trim();

    if (item === "") {
        alert("Write something first 😚");
        return;
    }

    items.push(item);
    document.getElementById('item').value = "";
    displayItems();
}

function displayItems() {
    let content = "";

    for (let i = 0; i < items.length; i++) {
        content += `
        <div class="task">
            <span class="text">${items[i]}</span>
            <div class="icons">
                <span class="done" onclick="toggleDone(this)">✔</span>
                <span class="delete" onclick="deleteItem(${i})">🗑️</span>
            </div>
        </div>
        `;
    }

    document.getElementById('items').innerHTML = content;
}

function toggleDone(element) {
    element.parentElement.parentElement.classList.toggle("completed");
}

function deleteItem(index) {
    items.splice(index, 1);   // يمسح العنصر بالمكان بتاعه
    displayItems();
}



function clearItem() {
    items.length = 0;
    displayItems();
}