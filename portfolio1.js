/* ===== COUNTER ANIMATION ===== */
const animate = (id, end) => {
  let el = document.getElementById(id), i = 0;
  const t = setInterval(() => {
    el.textContent = i;
    if (i++ >= end) clearInterval(t);
  }, 35);
};

animate('stat1', 2);
animate('stat2', 4);
animate('stat3', 1);

/* ===== MODAL ===== */
function openModal(title, body){
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').textContent = body;
  document.getElementById('modal').style.display = 'grid';
}

function closeModal(){
  document.getElementById('modal').style.display = 'none';
}

/* ===== CONTACT FORM ===== */
function sendMessage(e){
  e.preventDefault();
  alert('Thank you! Your message has been sent (demo).');
}

/* FOOTER YEAR */
document.getElementById('year').textContent = new Date().getFullYear();
