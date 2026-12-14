const API = 'http://localhost:3000/api';
const mensagem = document.getElementById('mensagem');
const abas = document.querySelectorAll('.aba');
const formEntrar = document.getElementById('form-entrar');
const formEsqueci = document.getElementById('form-esqueci');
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

function mostrarFormulario(nome) {
  formEntrar.classList.toggle('oculto', nome !== 'entrar');
  formEsqueci.classList.toggle('oculto', nome !== 'esqueci');
  formCadastrar.classList.toggle('oculto', nome !== 'cadastrar');
  abas.forEach((a) => a.classList.toggle('ativa', a.dataset.aba === nome));
  mostrar('');
}

// Troca entre as abas Entrar e Criar conta
abas.forEach((aba) => {
  aba.addEventListener('click', () => mostrarFormulario(aba.dataset.aba));
});

// Link "Esqueci a senha", logo abaixo do botão Entrar
document.getElementById('link-esqueci').addEventListener('click', (event) => {
  event.preventDefault();
  document.getElementById('email-esqueci').value = document.getElementById('email').value;
  mostrarFormulario('esqueci');
});

document.getElementById('link-voltar').addEventListener('click', (event) => {
  event.preventDefault();
  mostrarFormulario('entrar');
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

formEsqueci.addEventListener('submit', async (event) => {
  event.preventDefault();
  mostrar('Enviando...');

  try {
    const { ok, corpo } = await enviar('/esqueci-senha', {
      email: document.getElementById('email-esqueci').value,
    });

    if (!ok) return mostrar(corpo.erro || 'Não foi possível enviar o link.', 'erro');

    formEsqueci.reset();
    mostrar(corpo.mensagem, 'sucesso');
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
    mostrarFormulario('entrar');
    mostrar(corpo.mensagem, 'sucesso');
  } catch {
    mostrar('Não foi possível conectar ao servidor.', 'erro');
  }
});