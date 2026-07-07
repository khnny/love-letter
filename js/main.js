(function () {
  const overlay = document.getElementById('envelopeOverlay');
  const openBtn = document.getElementById('openEnvelope');
  const main = document.getElementById('mainContent');
  const letterDate = document.getElementById('letterDate');
  const letterLines = document.querySelectorAll('.letter-line');
  const signature = document.querySelector('.signature');
  const title = document.querySelector('.letter-title');

  const today = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  letterDate.textContent = today.toLocaleDateString('en-US', options);

  function revealLetter() {
    title.style.opacity = '1';
    title.style.transition = 'opacity 1s ease';

    letterDate.style.opacity = '1';
    letterDate.style.transition = 'opacity 1s ease 0.3s';

    letterLines.forEach(function (line, index) {
      setTimeout(function () {
        line.classList.add('visible');
      }, 600 + index * 500);
    });

    setTimeout(function () {
      signature.classList.add('visible');
    }, 600 + letterLines.length * 500 + 300);
  }

  function openEnvelope() {
    openBtn.classList.add('open');

    setTimeout(function () {
      overlay.classList.add('hidden');
      main.hidden = false;
      main.classList.add('visible');
      revealLetter();
    }, 700);
  }

  openBtn.addEventListener('click', openEnvelope);
})();
