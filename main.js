const nombrePokemon = document.getElementById("nombrePokemon");
const imagenPokemon = document.getElementById("imagenPokemon");

// con FETCH nos podemos conectar desde el cliente a una aplicación que no shace de puente hacia una base de datos (API) (Application Program Interface)

// primero necesitamos una URL a la que conectar
let miURL = "https://pokeapi.co/api/v2/pokemon/1";

//estructura:
//fetch(url).then(respuesta).then(data).catch(si falla)

//fetch para conectar con esa url
//se usan funciones flechas para que el codigo sea más corto

fetch(miURL)
.then((respuesta) => respuesta.json())  // de texto plano a json real
.then((data) => {
    console.log(data);
    console.log(data.abilities);
    console.log(data.abilities[1]);
    console.log(data.abilities[1].ability.name);
    console.log(data.name);
    //aqui ponemos el texto del nombre:
    nombrePokemon.innerText = data.name;

    console.log(data.sprites.front_default);
    //aqui cambiamos el src de la imagen
    imagenPokemon.src = data.sprites.front_default;
}
)
.catch((error) => console.warn("algo no me cuadra aquí"));


// también existe la versión async/await
// async function nombreFuncion() / try: await fetch(url) data = await response  y ahi el codigo / catch
/*
async function obtenerPokemon() {
    try {
        const respuesta = await fetch(miURL);

        // convertir la respuesta a JSON
        const data = await respuesta.json();

        console.log(data);
        console.log(data.abilities);
        console.log(data.abilities[1]);
        console.log(data.abilities[1].ability.name);
        console.log(data.name);

        // poner el nombre
        nombrePokemon.innerText = data.name;

        console.log(data.sprites.front_default);

        // cambiar imagen
        imagenPokemon.src = data.sprites.front_default;

    } catch (error) {
        console.warn("algo no me cuadra aquí");
    }
}
// llamar a la función
obtenerPokemon();*/