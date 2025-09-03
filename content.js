chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log("REquest come ");
  if (msg.action === "processFeed") {
    const { xml, tracked, lastIds } = msg;
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xml, "text/xml");
    const entries = Array.from(xmlDoc.getElementsByTagName("entry"));

    const seen = new Set(lastIds);
    const newIds = [];

    entries.forEach((entry) => {
      const id = entry.getElementsByTagName("id")[0]?.textContent;
      const author = entry
        .getElementsByTagName("author")[0]
        ?.getElementsByTagName("email")[0]?.textContent;

      if (id && author && tracked.includes(author) && !seen.has(id)) {
        newIds.push(id);

        // Play sound
        const audio = new Audio(chrome.runtime.getURL("sound.mp3"));
        audio.play();

        // // Ask background to show notification
        // chrome.runtime.sendMessage({
        //   action: "notify",
        //   title: "New Email",
        //   message: `From: ${author}`,
        // });
      }
    });

    sendResponse({ newIds });
    return true;
  }
});


