const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];

// Menu na telefonie
const nav = $('#nav');
const menu = $('#menu');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => e.target.matches('a') && setMenu(false));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

// Oferta: zakładki i punkty na ilustracji pokazują ten sam system
const tabs = all('[role=tab]');
const pins = all('.pin');
function show(key) {
  tabs.forEach((t) => {
    const on = t.dataset.key === key;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  pins.forEach((p) => p.setAttribute('aria-pressed', p.dataset.key === key));
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => show(t.dataset.key));
  t.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    show(next.dataset.key);
    next.focus();
  });
});
pins.forEach((p) => p.addEventListener('click', () => {
  show(p.dataset.key);
  $('#oferta').scrollIntoView();
}));
all('[data-add]').forEach((b) => b.addEventListener('click', () => {
  $(`#s-${b.dataset.add}`).checked = true;
  $('#kontakt').scrollIntoView();
}));

// Zapytanie: otwiera program pocztowy z gotową wiadomością
const form = $('#form');
const info = $('#info');
const MAIL = 'tomasz.michalski@lodzbit.pl';
const val = (id) => $(id).value.trim();
function inquiry() {
  const systems = all('.checks input:checked').map((c) => `- ${c.value}`).join('\n') || '- do ustalenia';
  return `Dzień dobry,

proszę o kontakt w sprawie wdrożenia.

Systemy:
${systems}

Obiekt: ${val('#obiekt')}
Skala: ${val('#skala')}

Uwagi: ${val('#uwagi') || '-'}

Imię i nazwisko: ${val('#imie')}
Firma / instytucja: ${val('#firma') || '-'}
Telefon: ${val('#telefon')}
E-mail: ${val('#email')}`;
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const subject = `Zapytanie ofertowe ŁódźBit: ${val('#firma') || val('#imie')}`;
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiry())}`;
  info.textContent = 'Wiadomość powinna otworzyć się w Twoim programie pocztowym. Wyślij ją stamtąd. Jeśli nic się nie otworzyło, skopiuj treść lub zadzwoń: 570 512 003.';
});
$('#kopiuj').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(inquiry());
    info.textContent = `Treść skopiowana. Wklej ją do wiadomości na adres ${MAIL}.`;
  } catch {
    info.textContent = `Nie udało się skopiować. Napisz na ${MAIL} lub zadzwoń: 570 512 003.`;
  }
});

$('#rok').textContent = new Date().getFullYear();
