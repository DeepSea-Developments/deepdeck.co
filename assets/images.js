// Keep diagrams readable without loading a third-party lightbox.
for (const avatar of document.querySelectorAll('.md-author img')) {
  const fallback = () => { if (avatar.parentElement) avatar.parentElement.textContent = avatar.alt[0]; };
  avatar.addEventListener('error',fallback,{once:true});
  if (avatar.complete && !avatar.naturalWidth) fallback();
}
for (const image of document.querySelectorAll('.md-typeset img:not(.twemoji)')) {
  if (image.closest('a, button, .md-author, .md-logo')) continue;
  const link = document.createElement('a');
  link.href = image.src;
  link.className = 'dd-zoom';
  link.setAttribute('aria-label','Enlarge ' + (image.alt || 'image'));
  image.replaceWith(link);
  link.append(image);
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const modal = document.createElement('dialog');
    modal.className = 'dd-figure';
    modal.setAttribute('aria-label',image.alt || 'Enlarged image');
    const close = document.createElement('button');
    close.textContent = 'Close ×';
    const large = new Image();
    large.alt = image.alt;
    large.src = image.src;
    modal.append(close,large);
    document.body.append(modal);
    modal.onclose = () => modal.remove();
    modal.onclick = () => modal.close();
    modal.showModal();
  };
}
