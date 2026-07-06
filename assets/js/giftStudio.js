(function () {
  "use strict";

  const boot = window.GIFT_STUDIO_BOOT || {};
  const apiBase = (window.APP_CONFIG?.apiBase || "api").replace(/\/+$/, "");
  const products = {
    mug: { label: "Personalized Mug", price: 3950, greeting: "A warm mug design works beautifully with a short name and one strong photo." },
    cake: { label: "Birthday Cake", price: 5500, greeting: "Cake designs look best with bold text and a simple topper-style layout." },
    card: { label: "Greeting Card", price: 1250, greeting: "Cards can carry more emotion. A short message and soft colors will feel thoughtful." },
    frame: { label: "Photo Frame", price: 4850, greeting: "Frames love clean spacing. Let the photo breathe." },
    tshirt: { label: "T-Shirt", price: 4200, greeting: "T-shirts need strong contrast so the design is readable from a distance." }
  };
  const stickers = ["💜", "🎂", "🌸", "🎈", "⭐", "🎁", "👶", "💍", "🎓", "🇱🇰"];
  const templates = [
    { name: "Birthday", bg: "#fff2f8", color: "#7b2bd6", sticker: "🎂", text: "Happy Birthday" },
    { name: "Anniversary", bg: "#fff7ef", color: "#b02b68", sticker: "💜", text: "Forever Loved" },
    { name: "Wedding", bg: "#f7f1ff", color: "#4b2380", sticker: "💍", text: "Best Wishes" },
    { name: "Mother's Day", bg: "#fff5fa", color: "#9b2f77", sticker: "🌸", text: "Love you Amma" },
    { name: "Graduation", bg: "#edf7ff", color: "#1c5ca8", sticker: "🎓", text: "So Proud" },
    { name: "New Year", bg: "#fff8d8", color: "#735300", sticker: "⭐", text: "Bright Year" }
  ];

  const els = {
    canvas: document.getElementById("giftCanvas"),
    mockupStage: document.getElementById("mockupStage"),
    productType: document.getElementById("productType"),
    title: document.getElementById("studioProductTitle"),
    chat: document.getElementById("mayaStudioChat"),
    toast: document.getElementById("studioToast"),
    upload: document.getElementById("imageUpload"),
    addText: document.getElementById("addTextBtn"),
    duplicate: document.getElementById("duplicateBtn"),
    font: document.getElementById("fontFamily"),
    fontSize: document.getElementById("fontSize"),
    textColor: document.getElementById("textColor"),
    stickers: document.getElementById("stickerGrid"),
    templates: document.getElementById("templateGrid"),
    improve: document.getElementById("improveBtn"),
    preview: document.getElementById("previewBtn"),
    save: document.getElementById("saveDesignBtn"),
    cart: document.getElementById("addCustomCartBtn"),
    undo: document.getElementById("undoBtn"),
    redo: document.getElementById("redoBtn"),
    status: document.getElementById("studioStatus"),
    saveState: document.getElementById("saveState"),
    center: document.getElementById("centerBtn"),
    zoomIn: document.getElementById("zoomInBtn"),
    zoomOut: document.getElementById("zoomOutBtn")
  };

  let canvas;
  let currentProduct = normalizeProductType(boot.productType || "mug");
  let currentZoom = 1;
  let history = [];
  let historyIndex = -1;
  let isRestoring = false;
  let savedDesign = null;

  function normalizeProductType(value) {
    const text = String(value || "").toLowerCase().replace(/[^a-z]/g, "");
    if (text.includes("cake")) return "cake";
    if (text.includes("card")) return "card";
    if (text.includes("frame")) return "frame";
    if (text.includes("shirt")) return "tshirt";
    return products[text] ? text : "mug";
  }

  function money(value) {
    return `Rs. ${Number(value || 0).toLocaleString("en-LK")}`;
  }

  function activeBaseProduct() {
    const product = products[currentProduct] || products.mug;
    return {
      label: boot.productName || product.label,
      price: Number(boot.price || product.price),
      sourceId: boot.sourceId || "",
      sourceUrl: boot.sourceUrl || "",
      sourceImage: boot.sourceImage || "",
      mockupType: currentProduct
    };
  }

  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  function maya(message) {
    const note = document.createElement("article");
    note.className = "maya-note";
    note.textContent = message;
    els.chat.appendChild(note);
    els.chat.scrollTop = els.chat.scrollHeight;
  }

  function apiPost(endpoint, payload) {
    return fetch(`${apiBase}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload || {})
    }).then((response) => response.json().catch(() => ({ success: false })));
  }

  function resizeCanvasToPrintArea() {
    const area = document.getElementById("printArea");
    const rect = area.getBoundingClientRect();
    canvas.setWidth(Math.max(320, rect.width));
    canvas.setHeight(Math.max(240, rect.height));
    canvas.renderAll();
  }

  function saveHistory() {
    if (isRestoring || !canvas) return;
    const snapshot = JSON.stringify(canvas.toJSON(["studioMeta"]));
    if (history[historyIndex] === snapshot) return;
    history = history.slice(0, historyIndex + 1);
    history.push(snapshot);
    history = history.slice(-40);
    historyIndex = history.length - 1;
  }

  function restoreHistory(index) {
    if (!history[index]) return;
    isRestoring = true;
    canvas.loadFromJSON(history[index], () => {
      canvas.renderAll();
      historyIndex = index;
      isRestoring = false;
    });
  }

  function setProduct(type, quiet = false) {
    currentProduct = normalizeProductType(type);
    const product = products[currentProduct];
    els.productType.value = currentProduct;
    els.title.textContent = activeBaseProduct().label;
    els.mockupStage.className = `mockup-stage product-${currentProduct}`;
    if (!quiet) {
      maya(boot.productName
        ? `Great. We’ll customize "${activeBaseProduct().label}" as a personalized Kapruka product.`
        : product.greeting);
    }
  }

  function addText(text = "Happy Birthday Amma") {
    const activeColor = els.textColor.value || "#5b2a86";
    const item = new fabric.Textbox(text, {
      left: canvas.width / 2 - 145,
      top: canvas.height / 2 - 32,
      width: 290,
      fill: activeColor,
      fontFamily: els.font.value,
      fontSize: Number(els.fontSize.value) || 42,
      fontWeight: "700",
      textAlign: "center",
      shadow: "rgba(75,35,128,0.18) 0 6px 14px"
    });
    canvas.add(item).setActiveObject(item);
    canvas.requestRenderAll();
    saveHistory();
  }

  function addSticker(sticker) {
    const item = new fabric.Text(sticker, {
      left: canvas.width / 2 - 28,
      top: canvas.height / 2 - 28,
      fontSize: 58
    });
    canvas.add(item).setActiveObject(item);
    canvas.requestRenderAll();
    saveHistory();
  }

  function addImageFromDataUrl(dataUrl) {
    fabric.Image.fromURL(dataUrl, (img) => {
      const scale = Math.min((canvas.width * 0.58) / img.width, (canvas.height * 0.58) / img.height, 1);
      img.set({
        left: canvas.width / 2,
        top: canvas.height / 2,
        originX: "center",
        originY: "center",
        scaleX: scale,
        scaleY: scale,
        cornerColor: "#7b43d6",
        borderColor: "#7b43d6"
      });
      canvas.add(img).setActiveObject(img);
      canvas.requestRenderAll();
      saveHistory();
      maya("Nice photo. I’ll keep it centered so it feels intentional.");
    }, { crossOrigin: "anonymous" });
  }

  function selectedTextObject() {
    const active = canvas.getActiveObject();
    return active && (active.type === "textbox" || active.type === "text") ? active : null;
  }

  function applyTemplate(template) {
    canvas.setBackgroundColor(template.bg, canvas.renderAll.bind(canvas));
    canvas.getObjects().forEach((obj) => {
      if (obj.type === "textbox" || obj.type === "text") {
        obj.set({ fill: template.color, fontFamily: "Georgia" });
      }
    });
    if (!canvas.getObjects().some((obj) => obj.type === "textbox")) addText(template.text);
    addSticker(template.sticker);
    saveHistory();
    maya(`${template.name} colors applied. This feels more composed already.`);
  }

  function improveDesign() {
    const objects = canvas.getObjects();
    if (!objects.length) {
      addText("With Love");
      addSticker("💜");
    }
    objects.forEach((obj, index) => {
      obj.set({
        originX: "center",
        originY: "center",
        left: canvas.width / 2,
        top: canvas.height / 2 + (index - (objects.length - 1) / 2) * 58
      });
      if (obj.type === "textbox" || obj.type === "text") {
        obj.set({
          fill: currentProduct === "cake" ? "#8c2f66" : "#5b2a86",
          fontFamily: currentProduct === "card" ? "Georgia" : "Inter",
          textAlign: "center",
          fontWeight: "800"
        });
      }
    });
    canvas.setBackgroundColor(currentProduct === "tshirt" ? "#f7f1ff" : "#fff7ef", canvas.renderAll.bind(canvas));
    canvas.requestRenderAll();
    saveHistory();
    maya("I centered the design, softened the colors, and made the typography feel more premium.");
  }

  function exportCanvasOnly() {
    return canvas.toDataURL({ format: "png", multiplier: 2 });
  }

  async function exportPreview() {
    if (window.html2canvas) {
      try {
        const rendered = await html2canvas(els.mockupStage, {
          backgroundColor: null,
          scale: 2,
          useCORS: true
        });
        return rendered.toDataURL("image/png");
      } catch (error) {
        return exportCanvasOnly();
      }
    }
    return exportCanvasOnly();
  }

  async function saveDesign() {
    els.save.disabled = true;
    els.saveState.textContent = "Saving...";
    const preview = await exportPreview();
    const baseProduct = activeBaseProduct();
    const payload = {
      product_type: currentProduct,
      product_name: baseProduct.label,
      price: baseProduct.price,
      preview_image: preview,
      design_json: {
        fabric: canvas.toJSON(["studioMeta"]),
        product_type: currentProduct,
        source_product: baseProduct,
        zoom: currentZoom,
        saved_at: new Date().toISOString()
      }
    };

    const response = await apiPost("save-design.php", payload);
    els.save.disabled = false;
    if (!response?.success) {
      els.saveState.textContent = "Save failed";
      toast(response?.message || "Could not save design.");
      return null;
    }

    savedDesign = response;
    els.saveState.textContent = `Saved ${response.design_id}`;
    toast("Design saved");
    maya("Beautiful. I saved this design so you can edit it later.");
    return response;
  }

  async function addToCart() {
    const design = savedDesign || await saveDesign();
    if (!design?.success && !design?.design_id) return;
    const baseProduct = activeBaseProduct();
    const designId = design.design_id;
    const cartProduct = {
      id: `custom_${designId}`,
      name: `${baseProduct.label} - Customized`,
      price: baseProduct.price,
      currency: "LKR",
      image: design.preview_url,
      category: "Personalized Kapruka Product",
      url: baseProduct.sourceUrl,
      value_score: 96,
      customized: true,
      design_id: designId,
      product_type: currentProduct,
      source_id: baseProduct.sourceId,
      source_url: baseProduct.sourceUrl,
      edit_url: `gift-studio.php?design_id=${encodeURIComponent(designId)}`
    };
    const response = await apiPost("cart.php", { action: "add", product: cartProduct, quantity: 1 });
    if (response?.success) {
      toast("Customized gift added to cart");
      maya("I added your personalized design to the cart. You can still come back and edit it.");
    } else {
      toast("Could not add to cart yet.");
    }
  }

  function syncSelectedText() {
    const text = selectedTextObject();
    if (!text) return;
    text.set({
      fontFamily: els.font.value,
      fontSize: Number(els.fontSize.value),
      fill: els.textColor.value
    });
    canvas.requestRenderAll();
    saveHistory();
  }

  function initVoiceCommands() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const voiceButton = document.createElement("button");
    voiceButton.innerHTML = '<i class="bi bi-mic"></i> Voice Design';
    voiceButton.className = "ai-button";
    document.querySelector(".tools-panel").appendChild(voiceButton);
    voiceButton.addEventListener("click", () => {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.onresult = (event) => {
        const command = event.results[0][0].transcript || "";
        const lower = command.toLowerCase();
        if (lower.includes("write")) addText(command.replace(/write/i, "").trim() || "Happy Birthday Amma");
        if (lower.includes("left")) canvas.getActiveObject()?.set({ left: (canvas.getActiveObject().left || 0) - 20 });
        if (lower.includes("right")) canvas.getActiveObject()?.set({ left: (canvas.getActiveObject().left || 0) + 20 });
        if (lower.includes("center")) centerActive();
        canvas.requestRenderAll();
        saveHistory();
        maya(`I heard: "${command}". I adjusted the design for you.`);
      };
      recognition.start();
      toast("Listening... tell Maya what to design");
    });
  }

  function centerActive() {
    const active = canvas.getActiveObject();
    if (!active) return;
    active.set({ left: canvas.width / 2, top: canvas.height / 2, originX: "center", originY: "center" });
    canvas.requestRenderAll();
    saveHistory();
  }

  async function loadExistingDesign(designId) {
    const response = await apiPost("load-design.php", { design_id: designId });
    if (!response?.success || !response.design?.design_json?.fabric) {
      toast("Could not load design.");
      return;
    }
    setProduct(response.design.product_type || "mug", true);
    isRestoring = true;
    canvas.loadFromJSON(response.design.design_json.fabric, () => {
      canvas.renderAll();
      isRestoring = false;
      saveHistory();
      savedDesign = {
        success: true,
        design_id: response.design.design_id,
        preview_url: response.design.preview_url,
        product_name: response.design.product_name,
        price: response.design.price
      };
      els.saveState.textContent = `Loaded ${response.design.design_id}`;
      maya("I loaded your saved design. We can keep improving it.");
    });
  }

  function bindEvents() {
    els.productType.addEventListener("change", () => {
      setProduct(els.productType.value);
      saveHistory();
    });
    els.upload.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => addImageFromDataUrl(reader.result);
      reader.readAsDataURL(file);
    });
    els.addText.addEventListener("click", () => addText());
    els.duplicate.addEventListener("click", () => {
      const active = canvas.getActiveObject();
      if (!active) return;
      active.clone((clone) => {
        clone.set({ left: (active.left || 0) + 24, top: (active.top || 0) + 24 });
        canvas.add(clone).setActiveObject(clone);
        canvas.requestRenderAll();
        saveHistory();
      });
    });
    els.font.addEventListener("change", syncSelectedText);
    els.fontSize.addEventListener("input", syncSelectedText);
    els.textColor.addEventListener("input", syncSelectedText);
    document.querySelectorAll("[data-style]").forEach((button) => {
      button.addEventListener("click", () => {
        const text = selectedTextObject();
        if (!text) return;
        const style = button.dataset.style;
        if (style === "bold") text.set({ fontWeight: text.fontWeight === "800" ? "500" : "800" });
        if (style === "italic") text.set({ fontStyle: text.fontStyle === "italic" ? "normal" : "italic" });
        if (style === "underline") text.set({ underline: !text.underline });
        canvas.requestRenderAll();
        saveHistory();
      });
    });
    document.getElementById("backgroundSwatches").addEventListener("click", (event) => {
      const button = event.target.closest("[data-bg]");
      if (!button) return;
      canvas.setBackgroundColor(button.dataset.bg, canvas.renderAll.bind(canvas));
      saveHistory();
    });
    els.stickers.addEventListener("click", (event) => {
      const button = event.target.closest("[data-sticker]");
      if (button) addSticker(button.dataset.sticker);
    });
    els.templates.addEventListener("click", (event) => {
      const button = event.target.closest("[data-template]");
      if (button) applyTemplate(templates[Number(button.dataset.template)]);
    });
    document.querySelector(".suggestion-grid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-prompt]");
      if (!button) return;
      maya(`${button.dataset.prompt}? I’ll guide the design in that direction.`);
      improveDesign();
    });
    els.improve.addEventListener("click", improveDesign);
    els.preview.addEventListener("click", async () => {
      await exportPreview();
      toast("Preview refreshed in high resolution");
    });
    els.save.addEventListener("click", saveDesign);
    els.cart.addEventListener("click", addToCart);
    els.undo.addEventListener("click", () => restoreHistory(Math.max(0, historyIndex - 1)));
    els.redo.addEventListener("click", () => restoreHistory(Math.min(history.length - 1, historyIndex + 1)));
    els.center.addEventListener("click", centerActive);
    els.zoomIn.addEventListener("click", () => {
      currentZoom = Math.min(1.35, currentZoom + 0.08);
      document.getElementById("productMockup").style.transform = `scale(${currentZoom})`;
    });
    els.zoomOut.addEventListener("click", () => {
      currentZoom = Math.max(0.75, currentZoom - 0.08);
      document.getElementById("productMockup").style.transform = `scale(${currentZoom})`;
    });
    canvas.on("object:modified", saveHistory);
    canvas.on("object:added", () => {
      if (!isRestoring) els.saveState.textContent = "Unsaved changes";
    });
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeCanvasToPrintArea.timer);
      resizeCanvasToPrintArea.timer = window.setTimeout(resizeCanvasToPrintArea, 160);
    });
  }

  function renderButtons() {
    els.stickers.innerHTML = stickers.map((sticker) => `<button type="button" data-sticker="${sticker}">${sticker}</button>`).join("");
    els.templates.innerHTML = templates.map((template, index) => `<button type="button" data-template="${index}">${template.name}</button>`).join("");
  }

  function init() {
    canvas = new fabric.Canvas("giftCanvas", {
      preserveObjectStacking: true,
      backgroundColor: "#fff7ef",
      selectionColor: "rgba(123,67,214,0.14)"
    });
    renderButtons();
    setProduct(currentProduct, true);
    bindEvents();
    resizeCanvasToPrintArea();
    addText(currentProduct === "cake" ? "Happy Birthday" : "With Love");
    if (boot.sourceImage) addImageFromDataUrl(boot.sourceImage);
    saveHistory();
    if (boot.designId) loadExistingDesign(boot.designId);
    initVoiceCommands();
    maya(products[currentProduct].greeting);
  }

  if (window.fabric) {
    init();
  } else {
    toast("Gift Studio could not load Fabric.js.");
  }
})();
