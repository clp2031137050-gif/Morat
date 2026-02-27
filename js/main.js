//Cuando la pagina carga, ejecuta esta instruccion
document.addEventListener('DOMContentLoaded', async() =>{
    await loadComponents(); //carga el header y el footer


    document.querySelectorAll('.nav-link').forEach(
        link => link.href.endsWith(location.pathname.split('/').pop() || 'index.html')
        && link.classList.add('active'));
    

    //Detectar en que pagina estamos y cargar su contenido
    const pageId = document.body.id;

    if (document.getElementById('history-container')) renderHistory();
    if (document.getElementById('squad-container')) renderSquad();
    if (document.getElementById('stadium-container')) renderStadium();
    if (document.getElementById('concert-container')) renderConcert();
    if (document.getElementById('home-container')) renderHome();

});



//Funcion para cargar HTMLs
async function loadComponents() {
    const loadHTML = async (elementId, filePath) =>{
        const element = document.getElementById(elementId);
        element.innerHTML = await (await fetch(filePath)).text();
    };

    await loadHTML('header-placeholder', 'components/header.html');
    await loadHTML('footer-placeholder', 'components/footer.html');

}

function renderHistory(){
    const element = document.getElementById('history-container');
    element.innerHTML = window.moratHistory.map(function(item){
        let imagen = '';
       imagen = `<img src="${item.image}"
       class="img-fluid rounded mb-3 shadow-sm w-100"
       style="max-height:100px: object-fit:cover;">`;

       return`
          <div class="timeline-item">
              ${image}
              <div class="timeline-year">${item.year}</div>
              <h4 class= "h4">${item.title}</h4>
              <h4 class="text-muted">${item.description}<p/>
        </div>`;
        
    }).join;('');

}