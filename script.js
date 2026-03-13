let input = document.getElementById("inputItem")
let botao = document.getElementById("botao")
let lista = document.getElementById("lista")

botao.addEventListener("click", ()=> {

    const texto = input.value

    const li = document.createElement("li")

    li.innerText = texto

    lista.appendChild(li)

    input.value = ""

})