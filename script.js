function searchState() {

    let value = document
        .getElementById("search")
        .value
        .toLowerCase();

    let cards = document.getElementsByClassName("card");

    let found = false;

    for (let i = 0; i < cards.length; i++) {

        let text = cards[i].innerText.toLowerCase();

        if (text.includes(value)) {
            cards[i].style.display = "";   
            found = true;
        } else {
            cards[i].style.display = "none";
        }
    }

   
    let msg = document.getElementById("noResult");
    if (msg) {
        msg.style.display = found ? "none" : "block";
    }
}



let params = new URLSearchParams(window.location.search);
let state = params.get("name");

if (state && typeof data !== "undefined" && data[state]) {

    let title = state.charAt(0).toUpperCase() + state.slice(1);

    document.getElementById("content").innerHTML =
        "<h1>" + title + "</h1>" +
        data[state];

} else if (document.getElementById("content")) {

    document.getElementById("content").innerHTML =
        "<h1>No State Selected</h1>";
}