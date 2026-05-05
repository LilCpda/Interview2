# 🎯 Examen Combinado 05 — Nivel: Mid

**Temas:** Arrays `.filter()` · Arrays combinados (`.filter().map()`) · Eventos de formulario  
**Tiempo estimado:** 55 minutos

---

## Parte 1 — Teoría (10 min)

1. ¿Qué diferencia hay entre `.map()` y `.filter()`?
2. ¿`.filter()` puede modificar los elementos del array? ¿Por qué?
3. ¿Cómo encadenás `.filter()` y `.map()`? ¿Qué orden tiene sentido usar?
4. ¿Qué diferencia hay entre el evento `submit` y el evento `click` en un botón dentro de un form?
5. ¿Para qué sirve `classList.add()` y `classList.remove()`?
6. ¿Qué hace `e.preventDefault()` en un submit? ¿Qué pasa si no lo ponés?
7. ¿Cómo validás que un campo de texto no esté vacío con JS vanilla?

---

## Parte 2 — Katas JS (20 min)

```bash
npm install
npm test
```

### Kata 1 — `pokemonDeTipo(arr, tipo)`

Retorna solo los pokémon del tipo dado. Usá `.filter()`.

```
pokemonDeTipo([{nombre:"Charmander", tipo:"fuego"}, {nombre:"Squirtle", tipo:"agua"}], "fuego")
→ [{nombre:"Charmander", tipo:"fuego"}]
```

### Kata 2 — `personajesActivos(arr)`

Retorna solo los personajes donde `activo === true`. Usá `.filter()`.

```
personajesActivos([{nombre:"Rick", activo:true}, {nombre:"Bird Person", activo:false}])
→ [{nombre:"Rick", activo:true}]
```

### Kata 3 — `nombresDeActivos(arr)`

Recibe un array de personajes con `{ nombre, activo }`. Retorna un array con solo los **nombres** de los que están activos. Usá `.filter()` encadenado con `.map()`.

```
nombresDeActivos([{nombre:"Goku",activo:true},{nombre:"Raditz",activo:false}])
→ ["Goku"]
```

---

## Parte 3 — App Rota (25 min)

La app **"Filtro de Pokémon"** tiene un formulario para filtrar por tipo y una galería. **Hay 5 bugs.**

> 💡 Probá enviar el formulario — ¿recarga la página? ¿Los resultados se duplican? ¿El filtro distingue mayúsculas?

---

> 🛑 No abras `SOLUCIONES.md` hasta terminar.
