// ===========================
// MMJ UNIFORMES — SCRIPTS
// ===========================

// Menu mobile toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Fechar menu ao clicar em link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Formulário de contato
const form = document.getElementById('contatoForm');
const formOk = document.getElementById('formOk');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const whatsapp = document.getElementById('whatsapp').value;
  const empresa = document.getElementById('empresa').value;
  const tipo = document.getElementById('tipo').value;
  const mensagem = document.getElementById('mensagem').value;

  // Monta mensagem para WhatsApp
  const texto = encodeURIComponent(
    `Olá! Me chamo *${nome}*${empresa ? ` e sou da empresa *${empresa}*` : ''}.\n` +
    `Tenho interesse em: *${tipo || 'uniformes'}*.\n` +
    (mensagem ? `Mensagem: ${mensagem}\n` : '') +
    `Meu WhatsApp: ${whatsapp}`
  );

  // Abre WhatsApp com mensagem pré-preenchida
  window.open(`https://wa.me/5531999999999?text=${texto}`, '_blank');

  form.reset();
  formOk.style.display = 'block';
  setTimeout(() => { formOk.style.display = 'none'; }, 5000);
});

// Animação suave dos elementos ao entrar na tela
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .mini-card, .dif-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
