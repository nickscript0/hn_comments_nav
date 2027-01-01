/**
 * Copies the current Hacker News post to the clipboard as one line of AsciiDoc links, ready to paste into a document:
 * `<link url>[<title> (<site>)] - <discussion url>[HN Post]`
 *
 * Disabled: Ctrl+Shift+X used to run this. This extension is now only for moving around comment pages, and the key is
 * left free for another extension to use. The code stays for possible future use. Nothing imports it, so the build
 * leaves it out; to turn it back on, call it from `handleOtherKeypress` in main.ts.
 */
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
