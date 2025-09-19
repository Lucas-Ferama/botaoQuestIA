function criarBotao(text, ClasseBotao, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.classList.add("botao", ClasseBotao);
    button.addEventListener('click', onClick);
    return button;

};

const containerBtn = document.querySelector('.btn-container');

containerBtn.appendChild(criarBotao("Começar nova aventura", "btn-questia", () => {
    console.log("novo botão criado");
}));

containerBtn.appendChild(criarBotao("Carregar aventura", "btn-questia", () => {
    console.log("novo botão criado");
}));

containerBtn.appendChild(criarBotao("Salvar aventura", "btn-questia", () => {
    console.log("novo botão criado");
}));





