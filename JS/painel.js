const API = 'http://localhost:3000/api';
const token = localStorage.getItem('celeiro_token');

const MENUS = {
  admin: ['Início', 'Produtos', 'Estoque', 'Pedidos', 'Clientes', 'Financeiro', 'Notas fiscais', 'Usuários', 'Relatórios'],
  vendedor: ['Início', 'Produtos e preços', 'Estoque', 'Pedidos', 'Clientes', 'Notas de entrada', 'Relatórios'],
  cliente: ['Início', 'Comprar', 'Meus pedidos', 'Minha conta'],
};

const CARDS = {
  admin: ['Vendas do dia', 'Pedidos em aberto', 'Estoque baixo', 'Clientes cadastrados'],
  vendedor: ['Meus pedidos hoje', 'Clientes da carteira', 'Estoque baixo'],
  cliente: ['Último pedido', 'Pedidos em andamento'],
};

function sair() {
  localStorage.removeItem('celeiro_token');
  window.location.href = 'login.html';
}

async function carregarUsuario() {
  if (!token) return sair();

  try {
    const resposta = await fetch(API + '/eu', {
      headers: { Authorization: 'Bearer ' + token },
    });
    if (!resposta.ok) return sair();
    return await resposta.json();
  } catch {
    document.getElementById('saudacao').textContent = 'Não foi possível conectar ao servidor.';
    return null;
  }
}

function montar(usuario) {
  const perfil = usuario.perfil;

  document.getElementById('saudacao').textContent = `Olá, ${usuario.nome.split(' ')[0]}!`;
  document.getElementById('nome-usuario').textContent = `${usuario.nome} (${perfil})`;

  const menu = document.getElementById('menu');
  MENUS[perfil].forEach((item, i) => {
    const link = document.createElement('a');
    link.href = '#';
    link.textContent = item;
    if (i === 0) link.classList.add('ativo');
    menu.appendChild(link);
  });

  const cards = document.getElementById('cards');
  CARDS[perfil].forEach((titulo) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${titulo}</h3><p class="valor">—</p><small>Em breve</small>`;
    cards.appendChild(card);
  });
}

document.getElementById('sair').addEventListener('click', sair);

carregarUsuario().then((usuario) => {
  if (usuario) montar(usuario);
});