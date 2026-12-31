(function () {
  const params = new URLSearchParams(window.location.search);
  const from = params.get("from");
  const msg = params.get("msg");

  if (from || msg) {
    const banner = document.getElementById("wish-banner");
    document.getElementById("wish-from").textContent = from
      ? `Vœux envoyés par ${from}`
      : "Meilleurs vœux 2027";
    document.getElementById("wish-text").textContent =
      msg || "Bonne et heureuse année 2027 !";
    banner.classList.remove("hidden");
  }

  const generateBtn = document.getElementById("btn-generate-wish");
  const placeholder = document.getElementById("share-placeholder");
  const shareSection = document.getElementById("share-section");
  const shareLinkInput = document.getElementById("share-link");
  const copyBtn = document.getElementById("btn-copy-link");
  const copyLabel = document.getElementById("copy-label");
  const whatsappBtn = document.getElementById("btn-whatsapp");
  const qrImg = document.getElementById("wish-qr");

  generateBtn.addEventListener("click", () => {
    const name = document.getElementById("sender-name").value.trim();
    const message = document.getElementById("wish-message").value.trim();

    const url = new URL(window.location.origin + window.location.pathname);
    if (name) url.searchParams.set("from", name);
    if (message) url.searchParams.set("msg", message);
    const finalLink = url.toString();

    shareLinkInput.value = finalLink;
    placeholder.classList.add("hidden");
    shareSection.classList.remove("hidden");

    gsap.fromTo(
      shareSection,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
    );

    const waText = encodeURIComponent(
      `✨ ${name || "Quelqu'un"} t'envoie ses vœux pour 2027 !\nOuvre ton message ici : ${finalLink}`
    );
    whatsappBtn.href = `https://wa.me/?text=${waText}`;
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(finalLink)}`;

    if (window.lucide) window.lucide.createIcons();
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(shareLinkInput.value);
      copyLabel.textContent = "Copié !";
      setTimeout(() => (copyLabel.textContent = "Copier"), 2000);
    } catch {
      shareLinkInput.select();
      document.execCommand("copy");
    }
  });
})();