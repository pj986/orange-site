fetch('/api/offres')
.then(res => res.json())
.then(data => {
  const container = document.getElementById('offres');

  container.innerHTML = data.map(o => `
    <div class="card">
      <h3>${o.titre}</h3>
      <p>${o.description}</p>
      <strong>${o.prix}€</strong>
    </div>
  `).join('');
});