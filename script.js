const url_api = "https://rickandmortyapi.com/api/character"

const response = requestData(url_api)
const addCharacter = document.querySelector(".addCharacter")

async function requestData(url_api) {
    const response = await fetch(url_api);
    data = await response.json();
    console.log(data.results);
    let info = data.info;
    const button = document.getElementById("addCharacter");
    button.setAttribute("data-next", (info.next == null) ? "" : info.next);
    button.setAttribute("data-prev", (info.prev == null) ? "" : info.prev);
    let lista = document.getElementById("character");

    for (let index = 0; index < data.results.length; index++) {
        let character = data.results[index];
        let name = character.name;
        let gender = character.gender;
        let image = character.image;
        let species = character.species;
        lista.innerHTML += `<li>
        <img src = "${image}" alt = "${name}">
        <h2>${name}</h2>
        <h3>${species}</h3>
        <span>${gender}</span>
        </li>`;
        console.log(name);
    }

    // let index = 0
    // addCharacter.addEventListener("click", () => {
    //     let character = data.results[index];
    //     let name = character.name;
    //     let gender = character.gender;
    //     let image = character.image;
    //     let species = character.species;
    //     lista.innerHTML += `<li>
    //     <img src = "${image}" alt = "${name}">
    //     <h2>${name}</h2>
    //     <h3>${species}</h3>
    //     <span>${gender}</span>
    //     </li>`;
    //     index += 1
    //     console.log(name);
    // })
}
function loadMore() {
    const button = document.getElementById("addCharacter");
    const next = button.getAttribute("data-next")
    if (next == "" || next == null) {
        console.log("no hay url")
    } else {
        requestData(next);
    }

}