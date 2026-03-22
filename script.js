// 1. Filter Market Prices
function filterPrices() {
    let input = document.getElementById('priceSearch').value.toUpperCase();
    let table = document.getElementById('priceTable');
    let tr = table.getElementsByTagName('tr');

    for (let i = 1; i < tr.length; i++) {
        let td = tr[i].getElementsByTagName('td')[0];
        if (td) {
            let textValue = td.textContent || td.innerText;
            tr[i].style.display = textValue.toUpperCase().indexOf(input) > -1 ? "" : "none";
        }
    }
}

// 2. Calculate Profit
function calculateProfit() {
    let weight = document.getElementById('weight').value;
    let rate = document.getElementById('rate').value;
    let total = weight * rate;
    
    document.getElementById('totalProfit').innerText = "₱" + total.toLocaleString(undefined, {minimumFractionDigits: 2});
}

// 3. Post to Logistics Board (Simple UI update)
function postLoad() {
    let loc = document.getElementById('loc').value;
    let dest = document.getElementById('dest').value;
    let board = document.getElementById('truckBoard');

    if(loc == "" || dest == "") {
        alert("Please enter location and destination");
        return;
    }

    let newPost = document.createElement('div');
    newPost.className = 'post-item';
    newPost.innerHTML = `<strong>NEW:</strong> Load from ${loc} heading to ${dest}.`;
    
    // Add to top of board
    board.insertBefore(newPost, board.firstChild);

    // Clear inputs
    document.getElementById('loc').value = "";
    document.getElementById('dest').value = "";
}