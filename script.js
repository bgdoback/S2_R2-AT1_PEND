let input = document.getElementById("inputTarefa")
let botao = document.getElementById("btnAdicionar")
let lista = document.getElementById("listaTarefas")
let mensagem = document.getElementById("mensagem")

botao.addEventListener("click", ()=> {

    if(input.value == ""){

        mensagem.innerText = "Tarefa vazia!"
        mensagem.classList.add("text-danger")

    }
    else{
        const li = document.createElement("li")

    li.textContent = input.value

    lista.appendChild(li)

    input.value = ""

    mensagem.innerText = "Tarefa adicionada!"
    mensagem.classList.add("text-success")
    }

})