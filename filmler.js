const filmler = [
  { 
    id: "1",
    ad: "Oppenheimer",
    sekil: "Oppenheimer.jpg",
    aciqlama: "Atom bombasının yaradılmasının hekayəsi.",
    trailer: "Oppenheimer.mp4",
    date: "2023"
  }, 
  {
    id: "2",
    ad: "Inception",
    sekil: "inception.jpg",
    aciqlama: "Dom Cobb çox istedadlı bir oğrudur...",
    trailer: "Inception.mp4",
    date: "2010"
  },
  { 
    id: "3",
    ad: "Iron Man",
    sekil:"Iron Man.jpg",
    aciqlama: "Demir Adamın yaranma hekayəsi...",
    trailer: "ironman.mp4",
    date: "2008"
  }
];

// URL-dən id-ni alırıq
const urlParams = new URLSearchParams(window.location.search);
const filmId = urlParams.get("id"); // ID string olaraq alınır

// Filmi tapırıq
const film = filmler.find(f => f.id === filmId);

// HTML-ə yerləşdirmək üçün container
const container = document.getElementById("film-container");

if (film) {
  // Video elementi seçimi: MP4 və ya iframe
  const videoHtml = film.trailer.endsWith(".mp4")
    ? `<video controls width="100%"><source src="${film.trailer}" type="video/mp4"></video>`
    : `<iframe width="560" height="315" src="${film.trailer}" frameborder="0" allowfullscreen></iframe>`;

  container.innerHTML = `
    <h1>${film.ad} haqqında:</h1>
    <img src="${film.sekil}" alt="${film.ad}" width="300"><br><br>
    <p> ${film.aciqlama}</p>
    <h3>${film.ad} ${film.date}</h3>
    <h2>${film.date}</h2>
    <br>${videoHtml}<br><br>
    <a href="hdbaxda.html">Arxaya</a>
  `;
 } 
 else {
  container.innerHTML = "<p>Film tapılmadı.</p>";
} 

  // Axtarış modalı aç / bağla
  axtarBtn.onclick = () => axtaris.style.display = "block";
  exitBtn.onclick = () => axtaris.style.display = "none";

  // Axtarış
  axtarInput.addEventListener("input", () => {
    const yazilan = axtarInput.value.toLowerCase();
    neticeContainer.innerHTML = "";
    const filmlerFiltered = filmler.filter(f => f.ad.toLowerCase().includes(yazilan));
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
  });

const axtarInput = document.querySelector(".axtarinput");
const neticeContainer = document.getElementById("filmElementleri");

function filmleriGoster(filter = "") {
  neticeContainer.innerHTML = "";

  const filmlerFiltered = filmler.filter(f =>
    f.ad.toLowerCase().includes(filter.toLowerCase())
  );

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

// Axtarış input-da yazıldıqca süzgəc tətbiq olunur
axtarInput.addEventListener("input", () => {
  filmleriGoster(axtarInput.value);
});

// Axtarış pəncərəsi açılan kimi bütün filmləri göstər
const axtarBtn = document.getElementById("axtarBtn");
axtarBtn.addEventListener("click", () => {
  document.getElementById("axtar").style.display = "block";
  filmleriGoster(); // boş filter ilə bütün filmləri göstər
});