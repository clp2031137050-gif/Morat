const history = [
  {
    year: 2011,
    title: "Formación de Morat",
    description: "La banda se forma en Bogotá, Colombia, integrada por Juan Pablo Isaza, Juan Pablo Villamil, Simón Vargas y Martín Vargas. Su nombre surge de una finca llamada 'La Morat'.",
    image: "assets/morat-2011.jpg"

  },
  {
    year: 2015,
    title: "Mi Nuevo Vicio",
    description: "Morat alcanza reconocimiento internacional con el sencillo 'Mi Nuevo Vicio' junto a Paulina Rubio, logrando éxito en España y Latinoamérica.",
    image: "assets/morat-2015.jpg"
  },
  {
    year: 2016,
    title: "Sobre el Amor y sus Efectos Secundarios",
    description: "Lanzan su primer álbum de estudio con éxitos como 'Cómo Te Atreves' y 'Cuánto Me Duele'.",
    image: "assets/morat-2016.jpg"
  },
  {
    year: 2018,
    title: "Balas Perdidas",
    description: "Publican su segundo álbum de estudio consolidando su estilo folk-pop latino con canciones como 'Cuando Nadie Ve'.",
    image: "assets/morat-2018.jpg"
  },
  {
    year: 2021,
    title: "¿A Dónde Vamos?",
    description: "Lanzan su tercer álbum y realizan una gira internacional con múltiples conciertos Sold Out en América y Europa.",
    image: "assets/morat-2021.jpg"
  },
  {
    year: 2022,
    title: "Si Ayer Fuera Hoy",
    description: "Estrenan nuevo álbum con colaboraciones internacionales y continúan posicionándose como una de las bandas más importantes del pop latino.",
    image: "assets/morat-2022.jpg"
  },
  {
    year: 2024,
    title: "Giras Internacionales",
    description: "Morat continúa llenando arenas como el Movistar Arena y el WiZink Center, consolidando su éxito global.",
    image: "assets/morat-2024.jpg"
  }
];


document.addEventListener("DOMContentLoaded", function () {

  const container = document.getElementById("historia-container");

  history.forEach(item => {

    const timelineItem = document.createElement("div");
    timelineItem.classList.add("timeline-item", "mb-4");

    timelineItem.innerHTML = `
      <div class="timeline-year"></div>

      <div class="card shadow">
        <img src="${item.image}" class="card-img-top" alt="${item.title}">
        <div class="card-body">
          <h5 class="card-title">${item.year} - ${item.title}</h5>
          <p class="card-text">${item.description}</p>
        </div>
      </div>
    `;

    container.appendChild(timelineItem);

  });

});