// Copy buttons: a button with data-copy puts that text on the clipboard and says so for a moment
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

// For browsers that refuse the clipboard API: copy from a hidden text field
function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
  document.body.append(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  ta.remove();
  return ok;
}

document.addEventListener('click', async (ev) => {
  const b = ev.target.closest('button[data-copy]');
  if (!b) return;
  if (!(await copyText(b.dataset.copy))) {
    // No clipboard access: select the reference next to the button, so Ctrl+C works
    const code = b.parentElement && b.parentElement.querySelector('code');
    if (code) getSelection().selectAllChildren(code);
    return;
  }
  const label = b.textContent;
  b.textContent = b.dataset.done || '✓';
  setTimeout(() => { b.textContent = label; }, 1500);
});
