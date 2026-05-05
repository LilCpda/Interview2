const {
  pokemonDeTipo,
  personajesActivos,
  nombresDeActivos,
} = require("./katas");

describe("pokemonDeTipo", () => {
  const pokemon = [
    { nombre: "Charmander", tipo: "fuego" },
    { nombre: "Squirtle", tipo: "agua" },
    { nombre: "Bulbasaur", tipo: "planta" },
    { nombre: "Vulpix", tipo: "fuego" },
  ];

  test("filtra correctamente por tipo", () => {
    expect(pokemonDeTipo(pokemon, "fuego")).toEqual([
      { nombre: "Charmander", tipo: "fuego" },
      { nombre: "Vulpix", tipo: "fuego" },
    ]);
  });
  test("retorna array vacío si no hay coincidencias", () => {
    expect(pokemonDeTipo(pokemon, "psiquico")).toEqual([]);
  });
  test("no modifica el array original", () => {
    const copia = [...pokemon];
    pokemonDeTipo(pokemon, "fuego");
    expect(pokemon).toEqual(copia);
  });
});

describe("personajesActivos", () => {
  const personajes = [
    { nombre: "Rick", activo: true },
    { nombre: "Bird Person", activo: false },
    { nombre: "Morty", activo: true },
  ];

  test("retorna solo los activos", () => {
    expect(personajesActivos(personajes)).toEqual([
      { nombre: "Rick", activo: true },
      { nombre: "Morty", activo: true },
    ]);
  });
  test("retorna vacío si todos inactivos", () => {
    expect(personajesActivos([{ nombre: "X", activo: false }])).toEqual([]);
  });
});

describe("nombresDeActivos", () => {
  test("retorna solo nombres de activos", () => {
    const arr = [
      { nombre: "Goku", activo: true },
      { nombre: "Raditz", activo: false },
      { nombre: "Vegeta", activo: true },
    ];
    expect(nombresDeActivos(arr)).toEqual(["Goku", "Vegeta"]);
  });
  test("retorna array vacío si ninguno activo", () => {
    expect(nombresDeActivos([{ nombre: "X", activo: false }])).toEqual([]);
  });
});
