const menuBar = document.querySelector(".hamburger");
const menuNav = document.querySelector(".navbar");
const menuBarShowList = document.querySelector(".menu");

menuBar.addEventListener("click", () => {
  menuBar.classList.toggle("is-active");
  menuBarShowList.classList.toggle("menu-list-active");
});

window.addEventListener("scroll", () => {
  console.log(window.screenY > 0);
  const windowScroll = window.scrollY > 0;
  menuNav.classList.toggle("navbar-scroll-active", windowScroll);

  menuBar.classList.remove("is-active");
  menuBarShowList.classList.remove("menu-list-active");

  menuBar.classList.toggle("hamburger-active", window.scrollY > 200);
});

const loader = document.querySelector(".loader");

function loaderActive() {
  loader.classList.add("loader-active");
}

function loaderActiveTime() {
  setInterval(loaderActive, 2500);
}

window.onload = loaderActiveTime();
