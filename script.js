const slides = [
    {
        id: 'admiral',
        title: 'Rostov-on-Don, Admiral',
        city: 'Rostov-on-Don\nLCD admiral',
        area: '81 m2',
        time: '3.5 months',
        cost: 'Upon request',
        image: 'images/admiral.png',
        alt: 'Two dark armchairs and a glass table by a panoramic window',
    },
    {
        id: 'sochi',
        title: 'Sochi Thieves',
        city: 'Sochi\nThieves',
        area: '105 m2',
        time: '4 months',
        cost: 'Upon request',
        image: 'images/sochi.png',
        alt: 'Dining area beside a TV mounted on a textured wall',
    },
    {
        id: 'patriotic',
        title: 'Rostov-on-Don Patriotic',
        city: 'Rostov-on-Don\nPatriotic',
        area: '93 m2',
        time: '3 months',
        cost: 'Upon request',
        image: 'images/patriotic.png',
        alt: 'Open-plan living room and kitchen with a vase of pink tulips',
    },
];

const slider = document.querySelector('.projects');
const links = slider.querySelector('.projects__links');
const photos = slider.querySelector('.projects__photos');
const dots = slider.querySelector('.projects__dots');
const city = slider.querySelector('.projects__city');
const area = slider.querySelector('.projects__area');
const time = slider.querySelector('.projects__time');
const cost = slider.querySelector('.projects__cost');
let currentIndex = 0;

const slideElements = slides.map((slide, index) => {
    const photo = new Image();
    photo.id = slide.id;
    photo.src = slide.image;
    photo.alt = slide.alt;
    photos.append(photo);

    const link = document.createElement('a');
    link.className = 'projects__link';
    link.href = '#' + slide.id;
    link.textContent = slide.title;
    link.addEventListener('click', (event) => {
        event.preventDefault();
        showSlide(index);
    });
    links.append(link);

    const dot = document.createElement('button');
    dot.className = 'projects__dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Show ' + slide.title);
    dot.addEventListener('click', () => showSlide(index));
    dots.append(dot);

    return {photo, link, dot};
});

function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const slide = slides[currentIndex];
    city.textContent = slide.city;
    area.textContent = slide.area;
    time.textContent = slide.time;
    cost.textContent = slide.cost;

    slideElements.forEach(({photo, link, dot}, i) => {
        const isActive = i === currentIndex;
        photo.hidden = !isActive;
        for (const control of [link, dot]) {
            control.classList.toggle('is-active', isActive);
            control.setAttribute('aria-current', String(isActive));
        }
    });
}

slider.querySelector('.projects__arrow--prev').addEventListener('click', () => showSlide(currentIndex - 1));
slider.querySelector('.projects__arrow--next').addEventListener('click', () => showSlide(currentIndex + 1));
showSlide(0);
