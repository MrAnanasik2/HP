const emojis = [
    {
        "img": "img/garry.jpg",
        "Name": "Harry Potny",
        "gender": "male",
        "fuckultet": "Gryffendor",
        "wand": "defolt",
        "alive": "yes",
    },
    {
        "img": "img/her.jpg",
        "Name": "Hermiona Ganger",
        "gender": "female",
        "fuckultet": "Puffenduf",
        "wand": "weak",
        "alive": "maybe",
    },
    {
        "img": "img/ron.jpg",
        "Name": "Ron Ussles",
        "gender": "male",
        "fuckultet": "Scuffenduy",
        "wand": "edinorog hair",
        "alive": "yes",
    },
    {
        "img": "img/Drago.jpg",
        "Name": "Drako Milfoy",
        "gender": "male",
        "fuckultet": "Slyserin",
        "wand": "Dragon lore",
        "alive": "yes",
    },

  ];
  
  const facultySelect = document.querySelector('.faculty-select');
  const input = document.querySelector('input');
  const cardbox = document.querySelector('.cardbox');

  const maxCount = 20;

  function fillFacultySelect() {
    // собираем уникальные факультеты из массива emojis
    const faculties = [...new Set(emojis.map(item => item.fuckultet).filter(Boolean))];
  
    // оставляем только "Все факультеты"
    facultySelect.innerHTML = '<option value="">Все факультеты</option>';
  
    // добавляем по одному пункту на каждый факультет
    faculties.forEach(f => {
      const option = document.createElement('option');
      option.value = f;
      option.textContent = f;
      facultySelect.appendChild(option);
    });
  }

fillFacultySelect();
printEmojis(emojis);



function printEmojis(emojis) {

    cardbox.innerHTML = '';

    if(!emojis.length) return;

    
  
    for (let i = 0; i < Math.min(maxCount, emojis.length); i++) {
        cardbox.innerHTML += 
        `
            <div class="card">
                <img class="card-emoji" src="${emojis[i].img}" alt="${emojis[i].Name}">
                <p class="card-title">${emojis[i].Name}</p>
                <p class="card-desc">Гендер: ${emojis[i].gender}</p>
                <p class="card-desc">Факультет: ${emojis[i].fuckultet}</p>
                <p class="card-desc">Палока: ${emojis[i].wand}</p>
                <p class="card-desc">Жив: ${emojis[i].alive}</p>
            </div>
        `
        }
}

function filterEmojis() {
    const value = input.value.toLowerCase().trim();
    const faculty = facultySelect.value;

    let newEmojis = [];

    emojis.forEach((item) => {
        const matchName = item.Name.toLowerCase().includes(value);
        const matchFaculty = !faculty || item.fuckultet === faculty;

        if (matchName && matchFaculty) {
            // if (matchName) {
            newEmojis.push(item);
            console.log('char: ' + item);
            
        }
    });

    printEmojis(newEmojis);
}

input.oninput = filterEmojis;
facultySelect.onchange = filterEmojis;