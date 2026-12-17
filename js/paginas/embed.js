/* Páginas internas: quando abertas dentro do portfólio (iframe), o link "voltar" e a tecla Esc fecham o estudo de caso. */
{
  const framed = window.parent !== window;
  document.querySelectorAll('a[data-back]').forEach((a) =>
    a.addEventListener('click', (e) => {
      if (framed) {
        e.preventDefault();
        parent.postMessage({ t: 'closeCase' }, '*');
      }
    }),
  );
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && framed) parent.postMessage({ t: 'closeCase' }, '*');
  });
}
