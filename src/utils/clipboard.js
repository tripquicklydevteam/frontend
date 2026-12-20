export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // http pages (no clipboard API): copy through a hidden text box
    const box = document.createElement('textarea');
    box.value = text;
    box.style.cssText = 'position:fixed;top:-100px;opacity:0';
    document.body.append(box);
    box.select();
    const done = document.execCommand('copy');
    box.remove();
    return done;
  }
}
