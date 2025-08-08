const filmler = [
  { id: 1, ad: "Oppenheimer", date: 2023, sekil: "Oppenheimer.jpg", aciqlama: "Atom bombasının yaradılmasının hekayəsi.", trailer: "Oppenheimer.mp4" },
  { id: 2, ad: "Inception", date: 2010, sekil: "inception.jpg", aciqlama: "Yuxuların içində yuxularla reallıq arasında bir sərhəd.", trailer: "Inception.mp4" },
  { id: 3, ad: "Iron Man", date: 2008, sekil: "Iron Man.jpg", aciqlama: "Dəmir zirehli superqəhrəman.", trailer: "ironman.mp4" },
  { isntagramimg: "instagram.jpg", tiktokimg: "tiktok.jpg", facebookimg: "facebook.jpg", whatsappimg: "whatsapp.jpg"}
];

document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("film-container");
  const axtaris = document.getElementById("axtar");
  const daxilBtn = document.getElementById("daxilOlBtn");
  const daxilModal = document.getElementById("myModal");
  const modalClose = document.querySelector(".close");
  const axtarBtn = document.getElementById("axtarBtn");
  const exitBtn = document.querySelector(".exit");
  const axtarInput = document.querySelector(".axtarinput");
  const neticeContainer = document.getElementById("filmElementleri");

  filmler.forEach(film => {
    const div = document.createElement("div");
    div.className = "film";
    div.innerHTML = `
      <img src="${film.sekil}" alt="${film.ad}">
      <h3>${film.ad} <br> ${film.date}</h3>
    `;
    div.addEventListener("click", () => {
      window.location.href = `filmler.html?id=${film.id}`;
    });
    container.appendChild(div);
  });

  
  modalClose.onclick = () => daxilModal.style.display = "none";

  window.onclick = e => {
    if (e.target === daxilModal) daxilModal.style.display = "none";
    if (e.target === axtaris) axtaris.style.display = "none";
  };

  axtarBtn.addEventListener("click", () => {
    axtaris.style.display = "block";
    filmleriGoster(); // bütün filmləri göstər
  });

  exitBtn.onclick = () => axtaris.style.display = "none";

  axtarInput.addEventListener("input", () => {
    filmleriGoster(axtarInput.value);
  });
  

  function filmleriGoster(filter = "") {
    neticeContainer.innerHTML = "";

    const filmlerFiltered = filmler.filter(f => f.ad.toLowerCase().includes(filter.toLowerCase()));

    if (filmlerFiltered.length === 0) {
      neticeContainer.innerHTML = "<p style='color:white'>Film tapılmadı</p>";
      return;
    }

    filmlerFiltered.forEach(film => {
      const div = document.createElement("div");
      div.className = "filmid";
      div.textContent = film.ad;
      div.addEventListener("click", () => {
        window.location.href = `filmler.html?id=${film.id}`;
      });
      neticeContainer.appendChild(div);
    });
  }
});
