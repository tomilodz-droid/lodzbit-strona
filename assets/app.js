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

// Krawędź szkła rozświetla się w miejscu, nad którym jest kursor
if (matchMedia('(hover: hover)').matches) {
  all('.glass').forEach((el) => el.addEventListener('pointermove', (e) => {
    const box = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - box.left}px`);
    el.style.setProperty('--y', `${e.clientY - box.top}px`);
  }));
}

// Oferta: na komputerze rozwija się wybrana karta, na telefonie widać wszystkie
const cards = all('.sys article');
const openCard = (card) => {
  cards.forEach((c) => {
    c.classList.toggle('on', c === card);
    c.querySelector('h3 button').setAttribute('aria-expanded', c === card);
  });
  card.querySelector('strong').focus({ preventScroll: true });
};
cards.forEach((card) => card.querySelector('h3 button').addEventListener('click', () => openCard(card)));

// Pinezki na zdjęciu otwierają odpowiednią kartę oferty
all('.pin').forEach((pin) => pin.addEventListener('click', () => openCard($(pin.getAttribute('href')))));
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
