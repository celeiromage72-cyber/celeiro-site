const API = 'http://localhost:3000/api';
const mensagem = document.getElementById('mensagem');
const abas = document.querySelectorAll('.aba');
const formEntrar = document.getElementById('form-entrar');
const formCadastrar = document.getElementById('form-cadastrar');

function mostrar(texto, tipo = '') {
  mensagem.textContent = texto;
  mensagem.className = 'mensagem ' + tipo;
}

async function enviar(caminho, dados) {
  const resposta = await fetch(API + caminho, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  const corpo = await resposta.json();
  return { ok: resposta.ok, corpo };
}

// Troca entre as abas Entrar e Criar conta
abas.forEach((aba) => {
  aba.addEventListener('click', () => {
    abas.forEach((a) => a.classList.remove('ativa'));
    aba.classList.add('ativa');
    const entrar = aba.dataset.aba === 'entrar';
    formEntrar.classList.toggle('oculto', !entrar);
    formCadastrar.classList.toggle('oculto', entrar);
    mostrar('');
  });
});

formEntrar.addEventListener('submit', async (event) => {
  event.preventDefault();
  mostrar('Entrando...');

  try {
    const { ok, corpo } = await enviar('/login', {
      email: document.getElementById('email').value,
      senha: document.getElementById('senha').value,
    });

    if (!ok) return mostrar(corpo.erro, 'erro');

    localStorage.setItem('celeiro_token', corpo.token);
    window.location.href = 'painel.html';
  } catch {
    mostrar('Não foi possível conectar ao servidor.', 'erro');
  }
});

formCadastrar.addEventListener('submit', async (event) => {
  event.preventDefault();
  mostrar('Criando conta...');

  try {
    const { ok, corpo } = await enviar('/cadastro', {
      nome: document.getElementById('nome').value,
      email: document.getElementById('email-cadastro').value,
      documento: document.getElementById('documento').value,
      senha: document.getElementById('senha-cadastro').value,
    });

    if (!ok) return mostrar(corpo.erro, 'erro');

    formCadastrar.reset();
    document.querySelector('[data-aba="entrar"]').click();
    mostrar(corpo.mensagem, 'sucesso');
  } catch {
    mostrar('Não foi possível conectar ao servidor.', 'erro');
  }
});