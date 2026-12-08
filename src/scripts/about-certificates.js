// Wspólne powiększanie certyfikatów na stronie „O mnie” i podstronach metod.
// Pełnowymiarowy skan pobierany jest dopiero po otwarciu okna.
const certificates = document.querySelectorAll('.ff-about-page__license, .ff-about-page__timeline--courses, .method-certificate-list');
const dialog = document.querySelector('.ff-about-page__certificate-dialog');

if (certificates.length && dialog && typeof dialog.showModal === 'function') {
  const enlarged = dialog.querySelector('.ff-about-page__certificate-large');
  const caption = dialog.querySelector('.ff-about-page__certificate-caption');
  const closeButton = dialog.querySelector('.ff-about-page__certificate-close');
  let opener = null;

  const openCertificate = (event) => {
    const link = event.target.closest('.ff-about-page__certificate, .method-certificate, .ff-about-page__license-certificate');
    if (!link || !event.currentTarget.contains(link)) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    opener = link;
    enlarged.src = link.href;
    const name = link.dataset.certificateTitle || 'szkolenie';
    enlarged.alt = link.classList.contains('ff-about-page__license-certificate') ? name : `Certyfikat: ${name}`;
    caption.textContent = name;
    dialog.showModal();
    closeButton.focus();
  };
  certificates.forEach((container) => container.addEventListener('click', openCertificate));

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    // Kliknięcie w przyciemnione tło zamyka okno, ale kliknięcie w dokument nie.
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    enlarged.removeAttribute('src');
    if (opener && opener.isConnected) opener.focus();
    opener = null;
  });
}
