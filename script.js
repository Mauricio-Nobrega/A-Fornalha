async function verificarLogin(event) {
    if (event) {
        event.preventDefault();
    }

    const usuario = document.getElementById('user').value;
    const senha = document.getElementById('password').value;

    try {
        const resposta = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario, senha })
        });

        if (resposta.ok) {
            alert('Login efetuado com sucesso.');
            window.location.href = 'abadabaduh.html';
            return;
        }
    } catch (erro) {
        console.error('Não foi possível realizar o login:', erro);
    }

    {
        alert('Usuário ou senha incorretos.');
        document.getElementById('user').value = '';
        document.getElementById('password').value = '';
    }
}

function mostrarSenha() {
    var senha = document.getElementById("password");
    var campoSenha = document.getElementById("campoSenha");

    if (campoSenha.checked) {
        senha.type = "text";
    } else {
        senha.type = "password";
    }
}

function limparLogin() {
    document.getElementById("user").value = "";
    document.getElementById("password").value = "";

    var campoSenha = document.getElementById("campoSenha");
    if (campoSenha) {
        campoSenha.checked = false;
        document.getElementById("password").type = "password";
    }
}