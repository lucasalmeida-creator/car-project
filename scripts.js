let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let items = container.querySelectorAll('.list .item');
let number = container.querySelector('.indicators .number');
let dots = container.querySelectorAll('.indicators ul li');

let active = 0;
let firstPosition = 0;
let lastPosition = items.length - 1;

function showItem(position) {
    items[active].classList.remove('active');
    dots[active].classList.remove('active');

    active = position;
    items[active].classList.add('active');
    dots[active].classList.add('active');
    number.textContent = String(active + 1).padStart(2, '0');
}

nextButton.onclick = () => {
    showItem(active + 1 > lastPosition ? firstPosition : active + 1);
}

prevButton.onclick = () => {
    showItem(active - 1 < firstPosition ? lastPosition : active - 1);
}