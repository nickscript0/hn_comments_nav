// Kept for possible future use: Ctrl+Shift+X used to run this, and no key does now. Nothing imports it, so the
// build leaves it out of the extension until a key handler in main.ts calls it again.
export async function copyPostLink() {
    const errorMsg = `Error: Unable to parse title. The page format likely changed.`;
    const aElements = document.getElementsByClassName('titleline')[0].getElementsByTagName('a');
    if (aElements.length !== 2) {
        alert(errorMsg);
        return;
    }
    const title = aElements[0].textContent;
    const linkUrl = aElements[0].getAttribute('href');
    const linkText = aElements[1].textContent;
    if (!title || !linkUrl || title.trim() === '' || linkUrl.trim() === '') {
        alert(errorMsg);
        return;
    }

    const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
    const adocLinkText = `${url}[${title} (${linkText})] - ${document.URL}[HN Post]`;
    await navigator.clipboard.writeText(adocLinkText);
    alert(`Copied title to clipboard as adoc link.`);
}
