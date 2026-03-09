(() => {
  const FLAG_CLASS = "xross-pr-grayout";

  function parseDecodedSource(urlLike) {
    if (!urlLike) {
      return null;
    }

    let parsed;
    try {
      parsed = new URL(urlLike, window.location.href);
    } catch {
      return null;
    }

    if (parsed.hostname !== "xross-stars.com") {
      return null;
    }

    if (parsed.pathname !== "/_next/image") {
      return null;
    }

    const decoded = parsed.searchParams.get("url");
    if (!decoded) {
      return null;
    }

    return decoded;
  }

  function srcsetCandidates(srcset) {
    if (!srcset) {
      return [];
    }

    return srcset
      .split(",")
      .map((candidate) => candidate.trim().split(/\s+/)[0])
      .filter(Boolean);
  }

  function shouldGrayOutImage(img) {
    const candidates = new Set();

    if (img.currentSrc) {
      candidates.add(img.currentSrc);
    }

    if (img.src) {
      candidates.add(img.src);
    }

    for (const candidate of srcsetCandidates(img.srcset)) {
      candidates.add(candidate);
    }

    for (const candidate of candidates) {
      const decoded = parseDecodedSource(candidate);
      if (!decoded) {
        continue;
      }

      if (decoded.toLowerCase().includes("pr")) {
        return true;
      }
    }

    return false;
  }

  function updateImageState(img) {
    if (!(img instanceof HTMLImageElement)) {
      return;
    }

    img.classList.toggle(FLAG_CLASS, shouldGrayOutImage(img));
  }

  function updateAllImages(root = document) {
    const images = root.querySelectorAll("img");
    for (const img of images) {
      updateImageState(img);
    }
  }

  function injectStyle() {
    const style = document.createElement("style");
    style.textContent = `
      .${FLAG_CLASS} {
        filter: grayscale(100%) !important;
        opacity: 0.45 !important;
        transition: filter 0.2s ease, opacity 0.2s ease;
      }
    `;
    document.documentElement.appendChild(style);
  }

  function startObserver() {
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes") {
          updateImageState(mutation.target);
          continue;
        }

        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) {
            continue;
          }

          if (node instanceof HTMLImageElement) {
            updateImageState(node);
          }

          updateAllImages(node);
        }
      }
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "srcset"]
    });
  }

  injectStyle();
  updateAllImages();
  startObserver();
})();
