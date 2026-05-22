const cartContainer = document.getElementById('cartContainer');


let carrinho = JSON.parse(localStorage.getItem('cart')) || [];

/**
 * Renderiza os itens do carrinho no DOM a partir do localStorage.
 * @returns {void}
 */
function renderCarrinho() {

  cartContainer.innerHTML = '';

  if (carrinho.length === 0) {
    cartContainer.innerHTML = '<p>Carrinho vazio</p>';
    return;
  }

  carrinho.forEach((item, index) => {

    const div = document.createElement('div');
    div.classList.add('cart-item');

    div.innerHTML = `
      <p><strong>Produto:</strong> ${item.nome}</p>
      <p><strong>Estampa:</strong> ${item.estampa}</p>
      <p><strong>Tamanho:</strong> ${item.tamanho}</p>
      <p><strong>Quantidade:</strong> ${item.quantidade}</p>
      <button onclick="removerItem(${index})">Remover</button>
      <hr>
    `;

    cartContainer.appendChild(div);
  });
}

/**
 * Remove um item do carrinho pelo índice e atualiza a exibição.
 * @param {number} index - Posição do item no array do carrinho.
 * @returns {void}
 */
function removerItem(index) {
  carrinho.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(carrinho));
  renderCarrinho();
}

renderCarrinho();


