const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(expanded));
  navigation.classList.toggle('open', expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
    menu.focus();
  }
});
const projectForm = document.querySelector('#project-form');
const mailto = document.querySelector('#contact-email').href;
projectForm.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const subject = `Projektanfrage: ${values.get('place').replace(/[\r\n]/g, ' ')}`;
  const message = [
    'Guten Tag Herr Wcislo,',
    'ich möchte folgendes Projekt mit Ihnen besprechen:',
    values.get('project'),
    `Ort: ${values.get('place')}`,
    `Viele Grüße\r\n${values.get('name')}`,
  ].join('\r\n\r\n');
  window.location.href = `${mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
});
projectForm.hidden = false;

document.querySelector('#year').textContent = new Date().getFullYear();
const dialog = document.querySelector('#legal-dialog');
const contact = document.querySelector('#contact-details');
document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
  const imprint = button.dataset.dialog === 'imprint';
  document.querySelector('#legal-title').textContent = imprint ? 'Impressum · Entwurf' : 'Datenschutz · Entwurf';
  const content = document.querySelector('#legal-content');
  content.replaceChildren();
  if (imprint) {
    const address = contact.cloneNode(true);
    address.removeAttribute('id');
    address.querySelector('#contact-email').removeAttribute('id');
    content.append(address);
  } else {
    const paragraphs = [
      'Die Website lädt ihre Bilder, Schriften und Skripte vom eigenen Webauftritt. Ihr Hosting-Anbieter ist Vercel.',
      'Das Anfrageformular öffnet einen Entwurf in Ihrem E-Mail-Programm. Erst beim Versenden über Ihr E-Mail-Programm wird Ihre Nachricht an Konrad Wcislo übermittelt.',
      'Angaben zur Verarbeitung von Zugriffsdaten durch das Hosting und zur Bearbeitung von E-Mail-Anfragen werden noch ergänzt.',
    ];
    for (const text of paragraphs) {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      content.append(paragraph);
    }
  }
  dialog.showModal();
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
