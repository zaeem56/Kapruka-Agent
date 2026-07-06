<?php
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function studioRawParam(string $key, string $default = ''): string
{
    return trim(strip_tags((string) ($_GET[$key] ?? $default)));
}

function studioEscape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

$productRaw = studioRawParam('product', 'mug');
$titleRaw = studioRawParam('title', 'Personalized Mug');
$priceRaw = studioRawParam('price', '3950');
$imageRaw = studioRawParam('image', '');
$designIdRaw = studioRawParam('design_id', '');
$sourceIdRaw = studioRawParam('source_id', '');
$sourceUrlRaw = studioRawParam('source_url', '');

$product = studioEscape($productRaw);
$title = studioEscape($titleRaw);
$price = studioEscape($priceRaw);
$image = studioEscape($imageRaw);
$designId = studioEscape($designIdRaw);
$sourceUrl = studioEscape($sourceUrlRaw);

$bootConfig = [
    'productType' => $productRaw,
    'productName' => $titleRaw,
    'price' => (float) (preg_replace('/[^0-9.]/', '', $priceRaw) ?: '3950'),
    'sourceImage' => $imageRaw,
    'sourceId' => $sourceIdRaw,
    'sourceUrl' => $sourceUrlRaw,
    'designId' => $designIdRaw,
];
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Maya Gift Studio</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">
  <link href="assets/css/giftStudio.css?v=20260706-future-realistic1" rel="stylesheet">
</head>
<body>
  <script>
    window.APP_CONFIG = {
      apiBase: "api",
      appName: "Kapruka Gift Genie",
      assistantName: "Maya"
    };
    window.GIFT_STUDIO_BOOT = <?php echo json_encode($bootConfig, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP); ?>;
  </script>

  <main class="studio-shell" aria-label="Maya Gift Studio">
    <aside class="studio-panel maya-panel">
      <a class="back-link" href="index.php"><i class="bi bi-arrow-left"></i> Back to Kapruka Genie</a>
      <div class="maya-card">
        <div class="maya-photo">
          <img src="assets/images/maya-avatar-square.png" alt="Maya">
          <span></span>
        </div>
        <p class="eyebrow">Maya Gift Studio</p>
        <h1>Let's create something special together.</h1>
        <p>I’ll help you make this feel personal, premium, and gift-ready.</p>
      </div>

      <section class="maya-chat" id="mayaStudioChat" aria-live="polite">
        <article class="maya-note">Start with a photo, a name, or a feeling. I’ll keep the design balanced.</article>
      </section>

      <div class="suggestion-grid">
        <button data-prompt="Make this elegant"><i class="bi bi-gem"></i> Elegant</button>
        <button data-prompt="Make it suitable for Amma"><i class="bi bi-heart"></i> For Amma</button>
        <button data-prompt="Use romantic colors"><i class="bi bi-flower1"></i> Romantic</button>
        <button data-prompt="Make it luxury"><i class="bi bi-stars"></i> Luxury</button>
      </div>

      <section class="studio-actions">
        <button id="undoBtn"><i class="bi bi-arrow-counterclockwise"></i> Undo</button>
        <button id="redoBtn"><i class="bi bi-arrow-clockwise"></i> Redo</button>
      </section>

      <section class="recent-designs">
        <h2>Design Tips</h2>
        <ul>
          <li>Keep faces away from edges.</li>
          <li>Use 2 colors for a premium look.</li>
          <li>Short messages feel more elegant.</li>
        </ul>
      </section>
    </aside>

    <section class="studio-canvas-panel">
      <header class="studio-topbar">
        <div>
          <p class="eyebrow">Live Preview</p>
          <h2 id="studioProductTitle"><?php echo $title; ?></h2>
        </div>
        <div class="topbar-actions">
          <select id="productType" aria-label="Product type">
            <option value="mug">Personalized Mug</option>
            <option value="cake">Birthday Cake</option>
            <option value="card">Greeting Card</option>
            <option value="frame">Photo Frame</option>
            <option value="tshirt">T-Shirt</option>
          </select>
          <button id="zoomOutBtn" aria-label="Zoom out"><i class="bi bi-zoom-out"></i></button>
          <button id="zoomInBtn" aria-label="Zoom in"><i class="bi bi-zoom-in"></i></button>
        </div>
      </header>

      <?php if ($imageRaw !== '' || $sourceUrlRaw !== ''): ?>
      <aside class="source-product-card" id="sourceProductCard">
        <?php if ($imageRaw !== ''): ?>
          <img src="<?php echo $image; ?>" alt="<?php echo $title; ?>">
        <?php endif; ?>
        <div>
          <span><i class="bi bi-stars"></i> Customizing live Kapruka product</span>
          <strong><?php echo $title; ?></strong>
          <small>Original product is kept as the base item. Maya will save your design as a personalized version.</small>
        </div>
        <?php if ($sourceUrlRaw !== ''): ?>
          <a href="<?php echo $sourceUrl; ?>" target="_blank" rel="noopener">View original</a>
        <?php endif; ?>
      </aside>
      <?php endif; ?>

      <div class="mockup-stage product-mug" id="mockupStage">
        <div class="mockup-shadow"></div>
        <div class="product-mockup" id="productMockup">
          <div class="print-area" id="printArea">
            <canvas id="giftCanvas" width="760" height="520"></canvas>
          </div>
        </div>
      </div>

      <footer class="studio-status">
        <span id="studioStatus"><i class="bi bi-lightning-charge"></i> Live rendering is on</span>
        <span id="saveState">Not saved yet</span>
      </footer>
    </section>

    <aside class="studio-panel tools-panel">
      <div class="panel-head">
        <p class="eyebrow">Customize</p>
        <h2>Design Tools</h2>
      </div>

      <label class="upload-tile">
        <input id="imageUpload" type="file" accept="image/*">
        <i class="bi bi-cloud-arrow-up"></i>
        <span>Upload Photo</span>
      </label>

      <div class="tool-row">
        <button id="addTextBtn"><i class="bi bi-type"></i> Add Text</button>
        <button id="duplicateBtn"><i class="bi bi-copy"></i> Duplicate</button>
      </div>

      <div class="control-group">
        <label for="fontFamily">Font</label>
        <select id="fontFamily">
          <option value="Inter">Inter</option>
          <option value="Georgia">Georgia</option>
          <option value="Trebuchet MS">Trebuchet</option>
          <option value="Arial">Arial</option>
          <option value="Times New Roman">Classic Serif</option>
        </select>
      </div>

      <div class="split-controls">
        <label>Size <input id="fontSize" type="range" min="18" max="96" value="42"></label>
        <label>Color <input id="textColor" type="color" value="#5b2a86"></label>
      </div>

      <div class="tool-row compact">
        <button data-style="bold"><i class="bi bi-type-bold"></i></button>
        <button data-style="italic"><i class="bi bi-type-italic"></i></button>
        <button data-style="underline"><i class="bi bi-type-underline"></i></button>
        <button id="centerBtn"><i class="bi bi-align-center"></i></button>
      </div>

      <div class="control-group">
        <label>Background</label>
        <div class="swatches" id="backgroundSwatches">
          <button style="--swatch:#fff7ef" data-bg="#fff7ef"></button>
          <button style="--swatch:#f2e9ff" data-bg="#f2e9ff"></button>
          <button style="--swatch:#fff2f8" data-bg="#fff2f8"></button>
          <button style="--swatch:#edf7ff" data-bg="#edf7ff"></button>
          <button style="--swatch:#1f1438" data-bg="#1f1438"></button>
        </div>
      </div>

      <div class="control-group">
        <label>Stickers</label>
        <div class="sticker-grid" id="stickerGrid"></div>
      </div>

      <div class="control-group">
        <label>Templates</label>
        <div class="template-grid" id="templateGrid"></div>
      </div>

      <button class="ai-button" id="improveBtn"><i class="bi bi-magic"></i> Improve My Design</button>

      <div class="final-actions">
        <button id="previewBtn"><i class="bi bi-eye"></i> Preview</button>
        <button id="saveDesignBtn"><i class="bi bi-cloud-check"></i> Save</button>
        <button class="cart-btn" id="addCustomCartBtn"><i class="bi bi-bag-plus"></i> Add to Cart</button>
      </div>
    </aside>
  </main>

  <div class="studio-toast" id="studioToast" role="status" aria-live="polite"></div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
  <script src="assets/js/giftStudio.js?v=20260704-pod1"></script>
</body>
</html>
