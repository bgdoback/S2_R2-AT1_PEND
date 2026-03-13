let input = document.getElementById("inputTarefa")
let botao = document.getElementById("btnAdicionar")
let lista = document.getElementById("listaTarefas")
let mensagem = document.getElementById("mensagem")

botao.addEventListener("click", () => {

    if (input.value == "") {

        mensagem.innerText = "Tarefa vazia!"
        mensagem.classList.add("text-danger")

    }
    else {

        const li = document.createElement("li")
        const span = document.createElement("span")
        span.innerText = input.value

        const btnRemover = document.createElement("button")
        btnRemover.innerText = "Remover"
        btnRemover.classList.add("btn", "btn-danger", "btn-sm", "ms-3")

        btnRemover.addEventListener("click", () => {
            li.remove()
        });
        li.appendChild(span)
        li.appendChild(btnRemover)
        lista.appendChild(li)
        input.value = ""
        mensagem.innerText = "Tarefa adicionada!"
        mensagem.classList.add("text-success")
    }

});