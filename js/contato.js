/* Contato: ícone que copia o e-mail e mostra a confirmação. */
{
  const cp = document.getElementById('cpmail'),
    msg = document.getElementById('cpmsg');
  let tt;
  if (cp)
    cp.addEventListener('click', async () => {
      const t = 'vitoriaeliza.matias@gmail.com';
      try {
        await navigator.clipboard.writeText(t);
      } catch (e) {
        const x = document.createElement('textarea');
        x.value = t;
        document.body.appendChild(x);
        x.select();
        try {
          document.execCommand('copy');
        } catch (_) {}
        x.remove();
      }
      cp.classList.add('copied');
      msg.textContent = 'Copiado!';
      clearTimeout(tt);
      tt = setTimeout(() => {
        cp.classList.remove('copied');
        msg.textContent = '';
      }, 2000);
    });
}
