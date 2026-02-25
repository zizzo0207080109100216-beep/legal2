function tab(id) {
  document.querySelectorAll('.tab-sec').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  
  document.querySelectorAll('.c-btn').forEach(b => b.classList.remove('active'));
  event.currentTarget.classList.add('active');
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}