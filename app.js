const charactersContainer = document.getElementById("characters");
const loading = document.getElementById("loading");
const noResults = document.getElementById("noResults");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const nameFilter = document.getElementById("nameFilter");
const statusFilter = document.getElementById("statusFilter");
const genderFilter = document.getElementById("genderFilter");
const applyFilters = document.getElementById("applyFilters");

let apiUrl = "https://rickandmortyapi.com/api/character";
let nextPage = null;
let prevPage = null;

async function fetchCharacters(url) {
  try {
    loading.classList.remove("hidden");
    noResults.classList.add("hidden");
    charactersContainer.innerHTML = "";

    const response = await fetch(url);
    if (!response.ok) throw new Error("Error en la petición");

    const data = await response.json();

    renderCharacters(data.results);

    // Actualizar paginación
    nextPage = data.info.next;
    prevPage = data.info.prev;
    prevBtn.disabled = !prevPage;
    nextBtn.disabled = !nextPage;

  } catch (error) {
    noResults.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}

function renderCharacters(characters) {
  charactersContainer.innerHTML = characters.map(char => `
    <div class="bg-white shadow rounded-2xl overflow-hidden">
      <img src="${char.image}" alt="${char.name}" class="w-full h-48 object-cover">
      <div class="p-4">
        <h2 class="font-bold text-lg">${char.name}</h2>
        <p class="text-gray-600">Estado: ${char.status}</p>
        <p class="text-gray-600">Especie: ${char.species}</p>
      </div>
    </div>
  `).join("");
}

// Eventos de paginación
nextBtn.addEventListener("click", () => {
  if (nextPage) fetchCharacters(nextPage);
});
prevBtn.addEventListener("click", () => {
  if (prevPage) fetchCharacters(prevPage);
});

// Filtros
applyFilters.addEventListener("click", () => {
  let url = `${apiUrl}/?`;

  if (nameFilter.value) url += `name=${nameFilter.value}&`;
  if (statusFilter.value) url += `status=${statusFilter.value}&`;
  if (genderFilter.value) url += `gender=${genderFilter.value}`;

  fetchCharacters(url);
});

// Cargar la primera página
fetchCharacters(apiUrl);