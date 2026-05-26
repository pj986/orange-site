fetch('/admin/api/messages')
.then(res => res.json())
.then(data => {

  const container = document.getElementById('messages');

  container.innerHTML = data.map(m => `
    <div class="message">
      <strong>${m.nom}</strong> - ${m.email}
      <p>${m.message}</p>
    </div>
  `).join('');

});
const toggle = document.getElementById('toggleDark');

toggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
});
// Graphique statistiques
fetch('/admin/api/stats')
.then(res => res.json())
.then(data => {

  const ctx = document.getElementById('statsChart');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Offres', 'Messages', 'Clients'],
      datasets: [{
        label: 'Statistiques',
        data: [data.offres, data.messages, data.clients]
      }]
    }
  });

});
const socket = io();

socket.on('new_message', data => {
  alert("📩 Nouveau message !");
});
let page = 1;

function loadMessages() {
  fetch(`/admin/api/messages?page=${page}`)
  .then(res => res.json())
  .then(data => {

    document.getElementById('messages').innerHTML =
      data.map(m => `<p>${m.nom}</p>`).join('');

  });
}

document.getElementById('next').onclick = () => {
  page++;
  loadMessages();
};

loadMessages();
fetch('/admin/api/unread-count')
.then(res => res.json())
.then(data => {
  document.getElementById('badge').innerText = data.count;
});
document.getElementById('menuToggle').onclick = () => {
  document.getElementById('sidebar').classList.toggle('active');
};