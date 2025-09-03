const form = document.getElementById('searchForm');
const input = document.getElementById('searchInput');
const searches = document.getElementById('searches');
const animals = [

    "Perro", "Pato", "Pavo",
    "Gato", "Gorila", "Gallo",
    "León", "Lince", "Llama",
    "Conejo", "Cebra", "Cocodrilo",
    "Elefante", "Erizo", "Esquilo",
    "Tigre", "Tortuga", "Tiburón",
    "Rinoceronte", "Rata", "Ratón",
    "Oso", "Ocelote", "Orangután",
    "Zorro", "Zebra", "Zorrillo",
    "Vaca", "Víbora", "Venado",
    "Antílope", "Ardilla",
    "Ballena", "Búho", "Bisonte",
    "Hipopótamo", "Halcon", "Hiena"
];

input.addEventListener('input', function() {
    const value = input.value.trim().toLowerCase();
    const suggestions = animals.filter(animal => animal.toLowerCase().startsWith(value) && value !== "");
    let suggestionList = document.getElementById('suggestionList');
    if (suggestionList) {
        suggestionList.remove();
    }
    if (suggestions.length > 0) {
        suggestionList = document.createElement('ul');
        suggestionList.id = 'suggestionList';
        suggestions.forEach(animal => {
            const li = document.createElement('li');
            li.textContent = animal;
            li.onclick = () => {
                input.value = animal;
                suggestionList.remove();
            };
            suggestionList.appendChild(li);
        });
        const rect = input.getBoundingClientRect();
        suggestionList.style.position = 'absolute';
        suggestionList.style.left = rect.left + 'px';
        suggestionList.style.top = (rect.bottom + window.scrollY) + 'px';
        suggestionList.style.width = input.offsetWidth + 'px';
        document.body.appendChild(suggestionList);
    }
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const value = input.value.trim();
    if (value) {
        const li = document.createElement('li');
        li.textContent = value;
        searches.appendChild(li);
        input.value = '';
        
        let suggestionList = document.getElementById('suggestionList');
        if (suggestionList) {
            suggestionList.remove();
        }
    }
});
