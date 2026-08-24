async function verificarLogin(event) {
    if (event) {
        event.preventDefault();
    }

    var usuario = document.getElementById('user').value;
    var senha = document.getElementById('password').value;
    var popup = document.getElementById('popup');
    var popupMessage = document.getElementById('popup-message');
    var popupOK = document.getElementById('popup-ok'); // Botão OK dentro do popup

    try {
        var resposta = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario: usuario, senha: senha })
        });

        if (resposta.ok) {
        popupMessage.textContent = 'Login efetuado com sucesso.';
        popup.style.display = 'block';
        popupOK.style.display = 'block'; // Exibir botão OK dentro do popup

        // Redirecionar para outra página após 3 segundos
        setTimeout(function () {
            window.location.href = 'outra_pagina.html'; // Redirecionar para 'outra_pagina.html' após 3 segundos
        }, 3000); // 3000 milissegundos = 3 segundos
            return;
        }
    } catch (erro) {
        console.error('Não foi possível realizar o login:', erro);
    }

    {
        popupMessage.textContent = 'Usuário ou senha incorretos.';
        popup.style.display = 'block';
        popupOK.style.display = 'none'; // Ocultar botão OK se login for inválido
    }
}

function fecharPopup() {
    var popup = document.getElementById('popup');
    popup.style.display = 'none';
}