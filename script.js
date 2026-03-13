const inputnome = document.getElementById("inputNome")
const btnComprar = document.getElementById("btnComprar")
const mensagem = document.getElementById("mensagem")

botao.addEventListener("click", () =>{

    const nome = inputnome.value

    mensagem.innerText = "Seja bem vindo " + nome

});
