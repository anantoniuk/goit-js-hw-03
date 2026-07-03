const imgList = document.querySelectorAll("[data-src]");
const button = document.querySelector(".load__btn");

const onEntry = (entries, observer) => {
  entries.forEach((entry) => {
    // якщо елемент не в зоні видомості то нічого не робимо
    if (!entry.isIntersecting) return;
    const image = entry.target;
    // додається лінк до картинки
    image.src = image.dataset.src;
    // додається клас
    image.classList.add("loaded");
    // припиняє спостереження за елементом
    observer.unobserve(image);
  });
};

const observer = new IntersectionObserver(onEntry, { threshold: 0.5 });

// функція завантаження на клік
const handleEntry = () => {
  imgList.forEach((image) => {
    observer.observe(image);
  });
  button.textContent = "Завантажується";
};

button.addEventListener("click", handleEntry);

// можна ще додати різні розширення фотографій для швидкого завантаження
// та наприклад блюр перед натисканням на кнопку завантажити фото за мість анімації появи
