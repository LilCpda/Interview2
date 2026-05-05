const pokemon = [
  { id: 1, nombre: "Bulbasaur", tipo: "planta", sprite: 1 },
  { id: 4, nombre: "Charmander", tipo: "fuego", sprite: 4 },
  { id: 7, nombre: "Squirtle", tipo: "agua", sprite: 7 },
  { id: 25, nombre: "Pikachu", tipo: "electrico", sprite: 25 },
  { id: 37, nombre: "Vulpix", tipo: "fuego", sprite: 37 },
  { id: 54, nombre: "Psyduck", tipo: "agua", sprite: 54 },
  { id: 63, nombre: "Abra", tipo: "psiquico", sprite: 63 },
  { id: 152, nombre: "Chikorita", tipo: "planta", sprite: 152 },
  { id: 155, nombre: "Cyndaquil", tipo: "fuego", sprite: 155 },
];

const galeria = document.querySelector("#galeria");
const form = document.querySelector("#form-filtro");

form.addEventListener("click", (e) => {
  const tipoSeleccionado = document.querySelector("#select-tipo").value;

  const filtrados = tipoSeleccionado
    ? pokemon.filter((p) => p.tipo == tipoSeleccionado)
    : pokemon;

  filtrados.forEach((p) => {
    galeria.innerHTML += `
      <div class="card-pokemon">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.sprite}.png"
             alt="${p.nombre}" />
        <h3>${p.nombre}</h3>
        <span class="badge-tipo tipo-${p.tipo}">${p.tipo}</span>
      </div>
    `;
  });
});

// Mostrar todos al iniciar
function mostrarTodos() {
  galeria.innerHTML = "";
  pokemon.forEach((p) => {
    galeria.innerHTML += `
      <div class="card-pokemon">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.sprite}.png"
             alt="${p.nombre}" />
        <h3>${p.nombre}</h3>
        <span class="badge-tipo tipo-${p.tipo}">${p.tipo}</span>
      </div>
    `;
  });
}

mostrarTodos();
