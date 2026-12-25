for (const button of document.querySelectorAll('article button')) {
  button.onclick = () => {
    const info = button.nextElementSibling;
    info.hidden = !info.hidden;
    button.setAttribute('aria-expanded', String(!info.hidden));
  };
}
