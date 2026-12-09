// RoboFiesta PS2 starter interactions. Edit event details only after organizer confirmation.
const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Event search and category filters.
const searchInput = document.querySelector('#eventSearch');
const filterButtons = document.querySelectorAll('.filter');
const eventCards = document.querySelectorAll('.event-card');
let activeFilter = 'all';
function filterEvents() {
  const term = searchInput.value.trim().toLowerCase();
  eventCards.forEach(card => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.search.includes(term) || card.textContent.toLowerCase().includes(term);
    card.hidden = !(matchesCategory && matchesSearch);
  });
}
searchInput.addEventListener('input', filterEvents);
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  filterEvents();
}));

// Event details dialog.
const eventInfo = {
  code: {
    title: 'Code Battle',
    description: 'A timed programming challenge where participants solve coding problems using logic, speed and clean implementation.',
    facts: ['Team size: 1–2', 'Prize: Confirm with organizers', 'Rules/contact: Confirm with organizers']
  },
  bug: {
    title: 'Bug Squash',
    description: 'A three-round debugging challenge covering syntax errors, logic errors and more complex bugs.',
    facts: ['Team size: 1–2', 'Rounds: 3', 'Prize/contact: Confirm with organizers']
  }
};
const eventDialog = document.querySelector('#eventDialog');
document.querySelectorAll('.details-button').forEach(button => button.addEventListener('click', () => {
  const info = eventInfo[button.dataset.event];
  document.querySelector('#dialogTitle').textContent = info.title;
  document.querySelector('#dialogDescription').textContent = info.description;
  const facts = document.querySelector('#dialogFacts');
  facts.replaceChildren(...info.facts.map(fact => {
    const span = document.createElement('span');
    span.textContent = fact;
    return span;
  }));
  eventDialog.showModal();
}));
document.querySelector('#dialogClose').addEventListener('click', () => eventDialog.close());
document.querySelector('#dialogRegister').addEventListener('click', () => eventDialog.close());
eventDialog.addEventListener('click', event => {
  if (event.target === eventDialog) eventDialog.close();
});

// Demo-only form validation. This intentionally does not send or store user data.
const registrationForm = document.querySelector('#registrationForm');
const formMessage = document.querySelector('#formMessage');
registrationForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!registrationForm.reportValidity()) {
    formMessage.textContent = 'Please complete the required fields correctly.';
    return;
  }
  const formData = new FormData(registrationForm);
  const firstName = String(formData.get('name')).trim().split(/\s+/)[0];
  const selectedEvent = String(formData.get('event'));
  formMessage.textContent = `Thanks, ${firstName}! Your ${selectedEvent} demo form is complete. This is not an official registration.`;
  registrationForm.reset();
});
