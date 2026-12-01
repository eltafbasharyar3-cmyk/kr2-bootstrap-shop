const modal = document.querySelector('#orderHelp');
if (modal) {
  modal.addEventListener('show.bs.modal', (event) => {
    const product = event.relatedTarget?.dataset.product;
    modal.querySelector('#modal-order').href = product
      ? 'order.html?product=' + encodeURIComponent(product)
      : 'order.html';
  });
}

const form = document.querySelector('#order-form');
if (form) {
  const product = form.elements.product;
  const summary = document.querySelector('#selected-product');
  const result = document.querySelector('#order-result');
  const selected = new URLSearchParams(location.search).get('product');

  if ([...product.options].some(option => option.value === selected)) {
    product.value = selected;
  }

  function updateSummary() {
    const option = product.selectedOptions[0];
    summary.textContent = option.value
      ? option.textContent + ' · ' + option.dataset.price
      : 'Выберите модель в форме.';
    result.hidden = true;
  }

  updateSummary();
  product.addEventListener('change', updateSummary);
  form.addEventListener('input', () => { result.hidden = true; });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    result.hidden = false;
    result.focus();
  });
  form.querySelector('button[type="submit"]').disabled = false;
}
