const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('show');
});
const track = document.getElementById("track");
let pos = 0;
const speed = 1;

// aguarda TODAS as imagens carregarem antes de medir largura
function waitImagesLoaded() {
  const imgs = track.querySelectorAll("img");
  let loaded = 0;

  imgs.forEach(img => {
    img.onload = () => {
      loaded++;
      if (loaded === imgs.length) startCarousel();
    };
  });
}

function startCarousel() {
  const maxMove = track.scrollWidth / 2;

  function animate() {
    pos -= speed;

    if (Math.abs(pos) >= maxMove) {
      pos = 0;
    }

    track.style.transform = `translateX(${pos}px)`;

    requestAnimationFrame(animate);
  }

  animate();
}

waitImagesLoaded();
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  const windowHeight = window.innerHeight;

  reveals.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();




