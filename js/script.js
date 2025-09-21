const elementos = document.querySelector("#elementos");

function CrearImagen(event) {
    console.log(event.target.value);
    elementos.innerHTML = "";

    for (let i = 0; i < event.target.value; i++) {
        const tarj = document.createElement("div");
        const imagen = new Image();
        const titulo = document.createElement("h2");
        const text = document.createElement("p");
        const prec = document.createElement("h3");
        const boton = document.createElement("button");

        tarj.classList.add("tar");
        imagen.src = "../recursos/placeholder-imagen2.webp";
        imagen.classList.add("elementoImagen");

        titulo.classList.add("tarTit");
        titulo.textContent = "Producto " + (i + 1);
        text.classList.add("tarTex");
        text.textContent = "Pokebola Basica, la herramienta esencial para cualquier entrenador Pokémon."; ;
        prec.textContent = "$50 peso " ;
        boton.classList.add("btn", "btn-primary", "tarBot");
        boton.textContent = "Comprar";

        elementos.appendChild(tarj);
        tarj.appendChild(imagen);
        tarj.appendChild(titulo);
        tarj.appendChild(text);
        tarj.appendChild(prec);
        tarj.appendChild(boton);
    }
}