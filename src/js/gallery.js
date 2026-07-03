const galleryList = document.querySelectorAll("[data-target]");

const onEntry = (entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      const item = entry.target;
      const title = item.querySelector(".gallery__title");
      title.style.color = "rgb(41, 151, 255)";
      const img = item.querySelector(".gallery__img");
      const origin = img.dataset.source;
      img.src = origin;
    } else {
      const item = entry.target;
      const title = item.querySelector(".gallery__title");
      title.style.color = "grey";
    }
  });
};

const observer = new IntersectionObserver(onEntry, { threshold: 0.5 });

galleryList.forEach((item) => {
  observer.observe(item);
});
