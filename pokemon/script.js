document.addEventListener('DOMContentLoaded', function () {
    let currentPage = window.location.pathname;

    if (currentPage.indexOf('pokemon.html') !== -1) {
        loadPokemonData();
    } else {
        loadAllPokemons();
    }
});

function loadAllPokemons() {
    let listContainer = document.getElementById('pokemon-wrapper');
    if (!listContainer) return;

    fetch('https://pokeapi.co/api/v2/pokemon')
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            listContainer.innerHTML = '';

            let pokemons = data.results;

            for (let i = 0; i < pokemons.length; i++) {
                let pokemonName = pokemons[i].name;

                let link = document.createElement('a');
                link.href = 'pokemon.html?name=' + pokemonName;
                link.textContent = pokemonName;
                link.className = 'pokemon-link';

                let div = document.createElement('div');
                div.className = 'pokemon-item';
                div.appendChild(link);

                listContainer.appendChild(div);
            }
        })
        .catch(function (error) {
            listContainer.innerHTML = '<p>Произошла ошибка при загрузке данных о покемонах.</p>';
        });
}

function loadPokemonData() {
    let detailsContainer = document.getElementById('pokemon-details');
    if (!detailsContainer) return;

    let urlParams = new URLSearchParams(window.location.search);
    let name = urlParams.get('name');

    if (!name) {
        detailsContainer.innerHTML = '<p>Имя покемона не указано!</p>';
        return;
    }

    fetch('https://pokeapi.co/api/v2/pokemon/' + name)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Покемон не найден');
            }
            return response.json();
        })
        .then(function (data) {
            let abilitiesArray = [];
            for (let i = 0; i < data.abilities.length; i++) {
                abilitiesArray.push(data.abilities[i].ability.name);
            }
            let abilitiesText = abilitiesArray.join(', ');
            let typesArray = [];
            for (let i = 0; i < data.types.length; i++) {
                typesArray.push(data.types[i].type.name);
            }
            let typesText = typesArray.join(', ');
            detailsContainer.innerHTML = `
                <h2>Имя: ${data.name}</h2>
                <div class="info-block">
                    <p><strong>Способности (abilities):</strong> ${abilitiesText}</p>
                    <p><strong>Вес (weight):</strong> ${data.weight}</p>
                    <p><strong>Типы (types):</strong> ${typesText}</p>
                </div>
            `;
        })
        .catch(function (error) {
            detailsContainer.innerHTML = '<p>Не удалось найти такого покемона или произошла ошибка загрузки.</p>';
        });
}
