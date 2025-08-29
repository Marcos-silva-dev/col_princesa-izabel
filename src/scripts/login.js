// Simulação de base de professores
const professores = [
    { cpf: '12345678901', nome: 'André Silva' },
    { cpf: '14833954990', nome: 'Marcos Rodrigues' }
];

// Função para validar CPF (apenas verifica se tem 11 números, ideal para testes)
function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g,''); // remove tudo que não for número
    return cpf.length === 11;
}

// Abrir modal com Ctrl + I e bloquear outros atalhos
document.addEventListener('keydown', function(event) {
    const target = event.target;
    const focoInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';

    if(event.ctrlKey && event.key.toLowerCase() === 'i') {
        event.preventDefault();
        document.getElementById('loginModal').style.display = 'flex';
        return;
    }

    if(!focoInput) {
        event.preventDefault();
    }
});

// Mostrar mensagem de bem-vindo ao digitar CPF
document.getElementById('cpf').addEventListener('input', function() {
    const cpf = this.value.replace(/[^\d]+/g,'');
    const prof = professores.find(p => p.cpf === cpf);

    if(validarCPF(cpf) && prof) {
        const msg = document.getElementById('bemVindo');
        msg.style.display = 'block';
        msg.textContent = `Bem-vindo, ${prof.nome}!`;
    } else {
        document.getElementById('bemVindo').style.display = 'none';
    }
});

// Login
document.getElementById('loginBtn').addEventListener('click', function() {
    const cpf = document.getElementById('cpf').value.replace(/[^\d]+/g,'');
    const senha = document.getElementById('senha').value;
    const prof = professores.find(p => p.cpf === cpf);

    if(!prof) { alert("CPF inválido"); return; }

    if(senha === "123admin") {
        alert("Você está usando a senha padrão, precisa trocar agora!");
        window.location.href = "/troca-senha.html?cpf=" + cpf;
        return;
    }

    alert(`Login realizado com sucesso! Bem-vindo, ${prof.nome}`);
    document.getElementById('loginModal').style.display = 'none';
    window.location.href = "/dashboard.html";
});