const glass = document.querySelector(".magnifying-glass");

const letter = document.querySelector("#letter");
const photo = document.querySelector("#photo");
const song = document.querySelector("#song");
const unknown = document.querySelector("#unknown");
const memory = document.querySelector("#memory");
const place = document.querySelector("#place");
const list = document.querySelector("#list");

let x = 0;
let y = 0;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    // Letter
    if (x === letter.offsetLeft && y === letter.offsetTop) {
        letter.classList.add("big");
    } else {
        letter.classList.remove("big");
    }

    // Photo
    if (x === photo.offsetLeft && y === photo.offsetTop) {
        photo.classList.add("big");
    } else {
        photo.classList.remove("big");
    }

    // Song
    if (x === song.offsetLeft && y === song.offsetTop) {
        song.classList.add("big");
    } else {
        song.classList.remove("big");
    }

    // Unknown
    if (x === unknown.offsetLeft && y === unknown.offsetTop) {
        unknown.classList.add("big");
    } else {
        unknown.classList.remove("big");
    }

    // Memory
    if (x === memory.offsetLeft && y === memory.offsetTop) {
        memory.classList.add("big");
    } else {
        memory.classList.remove("big");
    }

    // Place
    if (x === place.offsetLeft && y === place.offsetTop) {
        place.classList.add("big");
    } else {
        place.classList.remove("big");
    }

    // List
    if (x === list.offsetLeft && y === list.offsetTop) {
        list.classList.add("big");
    } else {
        list.classList.remove("big");
    }
};