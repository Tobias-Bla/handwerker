const config = window.siteConfig;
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
const contact = document.querySelector('#contact-details');
for (const [value, prefix] of [[config.phone, 'tel:'], [config.email, 'mailto:']]) {
  if (!value) continue;
  const link = document.createElement('a');
  link.textContent = value;
  link.href = prefix + (prefix === 'tel:' ? value.replace(/[^+\d]/g, '') : value);
  contact.append(link);
}
if (config.serviceArea) {
  const area = document.createElement('p');
  area.textContent = `Für Sie da: ${config.serviceArea}`;
  contact.append(area);
}
if (config.email) {
  document.querySelector('#submit-button').textContent = 'Anfrage per E-Mail vorbereiten';
  document.querySelector('#form-hint').textContent = 'Öffnet Ihr E-Mail-Programm mit Ihrer Anfrage. Erst dort versenden Sie die Nachricht.';
  document.querySelector('#contact-note').hidden = true;
}
document.querySelector('#project-form').addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const message = `Guten Tag Herr ${config.name.split(' ').at(-1)},\n\nich möchte folgendes Projekt mit Ihnen besprechen:\n\n${values.get('project')}\n\nOrt: ${values.get('place')}\n\nViele Grüße\n${values.get('name')}`;
  const status = document.querySelector('#form-status');
  if (config.email) {
    window.location.href = `mailto:${config.email}?subject=${encodeURIComponent('Projektanfrage: ' + values.get('place'))}&body=${encodeURIComponent(message)}`;
    status.textContent = 'Die Anfrage wurde an Ihr E-Mail-Programm übergeben. Bitte senden Sie sie dort ab.';
  } else {
    const url = URL.createObjectURL(new Blob([message], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'meine-projektanfrage.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Ihre Anfrage wurde als Textdatei vorbereitet. Sie wurde noch nicht versendet.';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
const dialog = document.querySelector('#legal-dialog');
document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
  const imprint = button.dataset.dialog === 'imprint';
  document.querySelector('#legal-title').textContent = imprint ? 'Impressum · Entwurf' : 'Datenschutz · Entwurf';
  const content = document.querySelector('#legal-content');
  content.replaceChildren();
  const paragraphs = imprint ? [config.name, config.address || 'Die vollständige Geschäftsanschrift wurde noch nicht hinterlegt.', config.email || 'Die geschäftlichen Kontaktdaten werden noch ergänzt.', 'Dieser Website-Entwurf ist noch nicht zur öffentlichen Veröffentlichung bestimmt. Unternehmensangaben und gegebenenfalls weitere Pflichtangaben müssen vor dem Start vervollständigt werden.'] : ['Die Website lädt ihre Bilder, Schriften und Skripte lokal. Es werden durch den Seitencode keine Analyse-, Marketing- oder Tracking-Dienste eingebunden und keine Cookies gesetzt.', 'Das Anfrageformular übermittelt keine Angaben an einen Server. Ohne hinterlegte E-Mail-Adresse erzeugt es eine Textdatei auf Ihrem Gerät. Mit hinterlegter E-Mail-Adresse öffnet es Ihr E-Mail-Programm. Erst wenn Sie dort senden, wird Ihre Nachricht über Ihren E-Mail-Anbieter verschickt.', 'Angaben zum Verantwortlichen, Hosting-Anbieter und dessen Verarbeitung von Zugriffsdaten müssen vor Veröffentlichung ergänzt und geprüft werden.'];
  paragraphs.forEach(text => { const p = document.createElement('p'); p.textContent = text; content.append(p); });
  dialog.showModal();
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
