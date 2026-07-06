<?php
session_start();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kapruka Gift Genie</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">
  <link href="assets/css/style.css?v=20260705-dark-responsive4" rel="stylesheet">
</head>
<body class="cart-empty">
  <div class="app-shell">
    <aside class="side-nav" id="sideNav" aria-label="Kapruka Gift Genie navigation">
      <div class="brand-wrap">
        <img class="brand-logo" src="assets/images/logo.png" alt="Kapruka Sri Lanka's No.1 Online Shop">
      </div>

      <button class="new-chat-btn" id="newChatBtn" type="button"><i class="bi bi-plus-lg"></i> New Chat</button>

      <nav class="nav-stack">
        <a class="nav-link active" href="#"><i class="bi bi-house-fill"></i><span>Home</span></a>
        <a class="nav-link" href="#cartItems"><i class="bi bi-cart3"></i><span>My Cart</span><b>3</b></a>
        <a class="nav-link" href="#"><i class="bi bi-bag-check"></i><span>Orders</span></a>
        <a class="nav-link" href="#"><i class="bi bi-heart"></i><span>Wishlist</span><b>5</b></a>
        <a class="nav-link" href="gift-studio.php"><i class="bi bi-palette"></i><span>My Designs</span><b>NEW</b></a>
        <a class="nav-link" href="#" data-open-life-planner><i class="bi bi-gift"></i><span>Surprise Planner</span><b>NEW</b></a>
        <a class="nav-link" href="#"><i class="bi bi-calendar-heart"></i><span>Occasions</span></a>
        <a class="nav-link" href="#"><i class="bi bi-geo-alt"></i><span>Addresses</span></a>
        <a class="nav-link" href="#"><i class="bi bi-tag"></i><span>Offers & Deals</span></a>
        <a class="nav-link" href="#"><i class="bi bi-question-circle"></i><span>Help & Support</span></a>
        <a class="nav-link" href="#"><i class="bi bi-gear"></i><span>Settings</span></a>
        <details class="maya-tools-panel upcoming-features" aria-label="Upcoming Maya shopping features">
          <summary>
            <span><i class="bi bi-stars"></i> Upcoming Features</span>
            <b>10</b>
          </summary>
          <div class="maya-tool-list">
            <button type="button" data-open-life-planner><i class="bi bi-calendar2-heart"></i><span>Life Event Planner</span></button>
            <button type="button" data-build-setup><i class="bi bi-box2-heart"></i><span>Build My Entire Setup</span></button>
            <a href="gift-studio.php"><i class="bi bi-brush"></i><span>Maya Gift Studio</span></a>
            <a href="#shoppingTwinCard"><i class="bi bi-person-hearts"></i><span>Shopping Twin</span></a>
            <a href="#compatibilityCard"><i class="bi bi-puzzle"></i><span>Product Compatibility</span></a>
            <a href="#productTrack"><i class="bi bi-award"></i><span>AI Value Score</span></a>
            <a href="#productTrack"><i class="bi bi-shield-check"></i><span>Scam Detector</span></a>
            <button type="button" id="sidebarDeliveryBtn"><i class="bi bi-truck"></i><span>Delivery Intelligence</span></button>
            <a href="#voiceShoppingBar"><i class="bi bi-mic"></i><span>Voice Shopping</span></a>
            <button type="button" data-open-future-predictor><i class="bi bi-stars"></i><span>Future Purchase Predictor</span></button>
          </div>
        </details>
      </nav>

      <section class="recent-chats" id="recentChats">
        <h3>Recent Chats</h3>
        <div class="recent-chat-list" id="recentChatList"></div>
      </section>

      <section class="sidebar-studio-card">
        <i class="bi bi-gift"></i>
        <h3>Maya Gift Studio</h3>
        <p>Design personalized gifts with photos, names, and special messages.</p>
        <a href="gift-studio.php">Start Designing <i class="bi bi-arrow-right"></i></a>
      </section>

      <section class="sidebar-user-card">
        <img data-asset="mayaHead" alt="">
        <div>
          <strong>Zaeem</strong>
          <span>Premium Member</span>
          <small>12,540 Points</small>
        </div>
      </section>
    </aside>

    <main class="main-panel">
      <header class="topbar">
        <button class="icon-btn mobile-menu" id="menuBtn" aria-label="Open menu"><i class="bi bi-list"></i></button>
        <div class="maya-head">
          <div class="maya-avatar-frame idle" id="mayaAvatar" aria-label="Maya is available">
            <img data-asset="mayaHead" alt="Maya shopping concierge">
            <span class="maya-eye maya-eye-left" aria-hidden="true"></span>
            <span class="maya-eye maya-eye-right" aria-hidden="true"></span>
            <span class="maya-mouth" aria-hidden="true"></span>
            <span class="maya-avatar-wave" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="maya-expression" aria-hidden="true"></span>
          </div>
          <div>
            <div class="hello-line">Hi Zaeem! <small><i></i> Online</small></div>
          </div>
        </div>
        <div class="experience-controls" aria-label="Display and language controls">
          <div class="auth-controls" id="authControls" aria-label="Account">
            <button class="auth-btn auth-login-btn" type="button" data-auth-open="login"><i class="bi bi-person"></i><span>Login</span></button>
            <button class="auth-btn auth-signup-btn" type="button" data-auth-open="signup"><i class="bi bi-person-plus"></i><span>Sign up</span></button>
          </div>
          <button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to dark mode">
            <i class="bi bi-moon-stars"></i>
            <span>Dark</span>
          </button>
          <div class="language-toggle" id="languageToggle" role="group" aria-label="Language">
            <button type="button" data-lang="en" class="active">EN</button>
            <button type="button" data-lang="si">à·ƒà·’à¶‚</button>
            <button type="button" data-lang="ta">à®¤à®®à®¿à®´à¯</button>
          </div>
        </div>
        
      </header>

      <section class="chat-stage">
        <div class="chat-hero-copy" aria-label="Maya introduction">
          <p class="chat-greeting">Good morning Zaeem!</p>
          <h1>I'm <span>Maya</span> <i class="bi bi-heart-fill"></i></h1>
          <h2>Your AI Shopping Assistant</h2>
          <p class="chat-intro">I can help you find the perfect gift, customize it, and deliver happiness.</p>
          <div class="chat-trust-row" aria-label="Kapruka trust badges">
            <span><i class="bi bi-shield-check"></i><b>100%</b> Trusted</span>
            <span><i class="bi bi-headset"></i><b>24/7</b> Support</span>
            <span><i class="bi bi-star"></i><b>Since</b> 2005</span>
            <span><i class="bi bi-truck"></i><b>Islandwide</b> Delivery</span>
          </div>
        </div>
        <div class="assistant-portrait">
          <div class="heart h1">â™¡</div>
          <div class="heart h2">â™¡</div>
          <div class="portrait-glow"></div>
          <img data-asset="mayaLarge" alt="Kapruka personal shopper Maya">
          <div class="maya-portrait-face" aria-hidden="true">
            <span class="portrait-eye portrait-eye-left"></span>
            <span class="portrait-eye portrait-eye-right"></span>
            <span class="portrait-mouth"></span>
          </div>
          <div class="maya-voice-aura" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          <div class="typing-orb"><span></span><span></span><span></span></div>
          <div class="connection-card">
            <span>Maya's gift instinct</span>
            <strong>Thoughtful, not flashy</strong>
            <small>I am balancing love, budget, and delivery timing.</small>
          </div>
        </div>

        <div class="conversation">
          <div class="chat-thread" id="chatThread" aria-live="polite">
            <div class="bubble assistant-bubble">
              <span class="bubble-avatar"><img data-asset="mayaHead" alt="Maya"></span>
              <div class="bubble-content">
                <p>Hi, I’m Maya. Tell me who this gift is for, your budget, and when it should arrive.</p>
                <p>I’ll keep it warm, personal, and practical.</p>
                <time>Now</time>
              </div>
            </div>
          </div>
          <div class="care-plan" aria-label="Maya care plan">
            <article>
              <i class="bi bi-person-heart"></i>
              <b>Relationship</b>
              <span>Amma, warm birthday mood</span>
            </article>
            <article>
              <i class="bi bi-wallet2"></i>
              <b>Budget</b>
              <span>Keep close to Rs. 10,000</span>
            </article>
            <article>
              <i class="bi bi-clock-history"></i>
              <b>Timing</b>
              <span>Tomorrow Colombo delivery</span>
            </article>
          </div>
          <div class="mood-row">
            <span><i class="bi bi-stars"></i> I'm learning your taste</span>
            <span><i class="bi bi-graph-up"></i> I found the best value option</span>
            <span><i class="bi bi-heart"></i> This gift matches your Amma's birthday mood</span>
          </div>
          <div class="quick-replies" id="quickReplies">
            <button data-intent="perfect"><i class="bi bi-check2-circle"></i> Yes, perfect</button>
            <button data-intent="cake"><i class="bi bi-cake2"></i> Add cake too</button>
            <button data-intent="premium"><i class="bi bi-stars"></i> Make it premium</button>
            <button data-intent="card"><i class="bi bi-envelope-heart"></i> Add a card</button>
            <button data-intent="note"><i class="bi bi-pen"></i> Write note</button>
          </div>
          <section class="message-composer">
            <div class="composer-coach" id="composerCoach">
              <i class="bi bi-magic"></i>
              <span>Maya can shop from a feeling: "simple but loving", "premium but not too much", or "Amma will smile".</span>
            </div>
            <div class="input-shell">
              <input id="messageInput" type="text" placeholder="Type a message or voice..." autocomplete="off">
              <button id="voiceBtn" class="voice-wave" aria-label="Voice message"><i class="bi bi-soundwave"></i></button>
              <button id="micBtn" class="mic-btn" aria-label="Record voice"><i class="bi bi-mic"></i></button>
              <button id="sendBtn" class="send-btn" aria-label="Send message"><i class="bi bi-send-fill"></i></button>
            </div>
            <div class="voice-shopping-bar" id="voiceShoppingBar" aria-label="Voice shopping language">
              <span><i class="bi bi-whatsapp"></i> Voice shopping</span>
              <div class="voice-lang-toggle" id="voiceLangToggle">
                <button type="button" data-voice-lang="si-LK" class="active">Sinhala</button>
                <button type="button" data-voice-lang="en-US">English</button>
                <button type="button" data-voice-lang="ta-LK">Tamil</button>
              </div>
            </div>
            <div class="suggestion-chips">
              <button data-suggestion="birthday"><i class="bi bi-cake2"></i> Birthday gifts</button>
              <button data-suggestion="parents"><i class="bi bi-person-heart"></i> Gifts for parents</button>
              <button data-suggestion="anniversary"><i class="bi bi-heart"></i> Anniversary</button>
              <button data-suggestion="office"><i class="bi bi-building"></i> Office gifts</button>
              <button data-suggestion="all"><i class="bi bi-grid"></i> All Categories</button>
            </div>
          </section>
        </div>
      </section>

      <section class="products-card glass-card">
        <div class="section-head">
          <h2>Handpicked gifts for Amma</h2>
          <button type="button" id="viewAllProductsBtn">View all</button>
        </div>
        <button class="carousel-btn prev" id="prevProducts" aria-label="Previous products"><i class="bi bi-chevron-left"></i></button>
        <div class="product-window">
          <div class="product-track" id="productTrack"></div>
        </div>
        <div class="live-catalog-bar" id="liveCatalogBar" hidden>
          <span id="productResultMeta">Showing live Kapruka products</span>
          <button type="button" id="loadMoreProducts">
            <i class="bi bi-arrow-down-circle"></i>
            Load more live Kapruka products
          </button>
        </div>
        <button class="carousel-btn next" id="nextProducts" aria-label="Next products"><i class="bi bi-chevron-right"></i></button>
      </section>

      <section class="setup-card glass-card d-none" id="setupCard" aria-live="polite">
        <div class="section-head">
          <h2>Entire Setup Options</h2>
          <button type="button" id="clearSetupBtn">Clear</button>
        </div>
        <div class="setup-grid" id="setupGrid"></div>
      </section>

      <section class="action-row">
        <button id="checkDeliveryBtn" type="button"><i class="bi bi-truck"></i> Check Delivery Time</button>
        <button><i class="bi bi-gift"></i> Add Gift Message</button>
        <button><i class="bi bi-ticket-perforated"></i> Apply Coupon</button>
        <button><i class="bi bi-arrow-left-right"></i> Compare Prices</button>
        <button><i class="bi bi-bookmark-heart"></i> Save for Later</button>
      </section>

      <section class="twin-banner">
        <div class="twin-icon"><i class="bi bi-person-hearts"></i></div>
        <div>
          <h2>Shopping Twin Activated</h2>
          <p>I've learned your taste, family reminders, and budget comfort. I will nudge you gently before you overpay.</p>
        </div>
        <button>Chat with Twin</button>
        <img data-asset="mayaHead" alt="Your shopping twin avatar">
      </section>

      <section class="feature-ribbon">
        <article><i class="bi bi-eye"></i><b>AI Mind Reader</b><span>Understands your needs</span></article>
        <article><i class="bi bi-activity"></i><b>Future Predictor</b><span>Suggests before you need</span></article>
        <article><i class="bi bi-cash-coin"></i><b>Financial Advisor</b><span>Smart budget planning</span></article>
        <article><i class="bi bi-shield-lock"></i><b>Scam Detector</b><span>Shop with confidence</span></article>
        <article><i class="bi bi-award"></i><b>Value Score</b><span>Best value always</span></article>
      </section>
    </main>

    <aside class="right-panel" id="rightPanel">
      <section class="concierge-card glass-card">
        <div class="concierge-avatar">
          <img data-asset="mayaHead" alt="Maya concierge">
          <span></span>
        </div>
        <div>
          <h2>Maya is with you</h2>
          <p id="liveStatusText">I am checking freshness, delivery fit, and whether this feels like a gift from you.</p>
        </div>
      </section>

      <section class="cart-card glass-card">
        <div class="cart-head">
          <h2>My Cart <span>(0 items)</span></h2>
          <button>View Cart</button>
        </div>
        <div id="cartItems" class="cart-items"></div>
        <div id="compatibilityCard" class="compatibility-card" hidden>
          <div>
            <span><i class="bi bi-puzzle-fill"></i> Bundle Match</span>
            <strong id="compatibilityScore">Checking...</strong>
          </div>
          <p id="compatibilityMessage">Maya is checking if these gifts work well together.</p>
          <div id="compatibilitySuggestions" class="compatibility-suggestions"></div>
        </div>
        <div class="totals">
          <div><span>Subtotal</span><b id="subtotal">Rs. 0</b></div>
          <div><span>Delivery</span><b id="delivery">Rs. 0</b></div>
          <div><span>Discount</span><b class="discount" id="discount">- Rs. 0</b></div>
          <div class="grand-total"><span>Total</span><b id="total">Rs. 0</b></div>
        </div>
        <div class="budget-advisor-card" id="budgetAdvisorCard" aria-live="polite">
          <div class="budget-advisor-head">
            <span><i class="bi bi-wallet2"></i> Smart Budget Advisor</span>
            <b id="budgetAdvisorStatus">Checking</b>
          </div>
          <div class="budget-progress" aria-hidden="true"><span id="budgetProgressFill"></span></div>
          <p id="budgetAdvisorMessage">Maya is checking your cart against the comfort budget.</p>
          <button type="button" id="budgetReduceBtn"><i class="bi bi-magic"></i> Reduce price with Maya</button>
        </div>
        <form class="coupon-box" id="couponForm" novalidate>
          <div class="coupon-input-row">
            <input id="couponInput" type="text" placeholder="Enter coupon code" autocomplete="off" aria-label="Coupon code">
            <button type="submit">Apply</button>
          </div>
          <p id="couponMessage" class="coupon-message" aria-live="polite"></p>
        </form>
        <button class="negotiator-btn" id="negotiatorBtn" type="button"><i class="bi bi-people"></i> Ask Maya to reduce price</button>
        <div class="negotiator-card d-none" id="negotiatorCard" aria-live="polite"></div>
        <button class="checkout-btn"><i class="bi bi-lock"></i> Proceed to Secure Checkout</button>
      </section>

      <section class="future-card glass-card" id="futurePredictorCard">
        <div class="future-head">
          <div>
            <span><i class="bi bi-stars"></i> Maya's Suggestions</span>
            <h3>Helpful add-ons</h3>
          </div>
          <button type="button" id="refreshFutureBtn" aria-label="Refresh prediction"><i class="bi bi-arrow-clockwise"></i></button>
        </div>
        <div id="futurePredictionList" class="future-list">
          <article>
            <span class="future-icon"><i class="bi bi-gift-fill"></i></span>
            <div>
              <b>Complete the General moment</b>
              <p>Your cart includes Little Racer Cake Kid's Happy Birthday Ribbon Cake For Boy, so a small matching add-on may make it feel more complete.</p>
            </div>
            <button type="button" data-future-action="Search add-ons">Search add-ons</button>
          </article>
        </div>
      </section>

      <section class="saving-card glass-card">
        <i class="bi bi-stars"></i>
        <span>You saved Rs. 2,300 with AI Best Price Finder</span>
        <button type="button">View Details</button>
      </section>

      

      <section class="insights-card glass-card">
        <div class="section-head">
          <h2>AI Shopping Insights for You</h2>
          <button type="button" aria-label="Collapse insights"><i class="bi bi-chevron-down"></i></button>
        </div>
        <div class="insight-grid">
          <article>
            <b>Best Time<br>to Buy</b>
            <p>In 3 days</p>
            <small>Save up to 12%</small>
          </article>
          <article>
            <b>Price Drop Alert</b>
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 90'%3E%3Crect width='120' height='90' rx='20' fill='%23f4efff'/%3E%3Crect x='32' y='30' width='22' height='36' rx='7' fill='%23ffd8b8'/%3E%3Crect x='58' y='28' width='26' height='38' rx='8' fill='%2398efe7'/%3E%3Cpath d='M30 68h58' stroke='%23241044' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E" alt="Audio deal">
            <p>Sony WH-1000XM5<br><small>Drops in 2 days</small></p>
            <button type="button">Watch</button>
          </article>
        </div>
      </section>

      <section class="profile-card memory-card glass-card" id="shoppingTwinCard">
        <div class="profile-top">
          <img data-asset="mayaHead" alt="Maya Shopping Twin">
          <div>
            <h3>Shopping Twin</h3>
            <p id="memorySubtitle">maya can remember your shopping style to help faster next time.</p>
          </div>
        </div>
        <div class="profile-memory" id="memoryBody"></div>
        <div class="profile-tags" id="memoryTags"></div>
        <div class="memory-actions" id="memoryActions"></div>
      </section>

      <section class="mission-card glass-card">
        <h3>AI Shopping Mission</h3>
        <p>Autonomous Shopping Agent is tracking delivery windows, social proof intelligence, compatibility, and emotion-based shopping fit.</p>
        <ul class="mission-list">
          <li><i class="bi bi-check-circle-fill"></i> Social proof looks strong</li>
          <li><i class="bi bi-check-circle-fill"></i> Delivery route is low risk</li>
          <li><i class="bi bi-hourglass-split"></i> Waiting for your final gift-note tone</li>
        </ul>
        <div class="mission-progress"><span></span></div>
      </section>

      
    </aside>
  </div>

  <footer class="app-footer" aria-label="Project footer">
    <span>Built for Kapruka Agent Challenge</span>
    <i aria-hidden="true"></i>
    <span>Powered by Kapruka MCP</span>
  </footer>

  <div class="mobile-backdrop" id="backdrop"></div>
  <div class="comparison-tray" id="comparisonTray" aria-live="polite"></div>

  <div class="modal fade comparison-modal" id="comparisonModal" tabindex="-1" aria-labelledby="comparisonModalTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-xl">
      <div class="modal-content">
        <div class="modal-header">
          <div>
            <p class="modal-kicker">Maya Compare</p>
            <h2 class="modal-title" id="comparisonModalTitle">Compare products</h2>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body" id="comparisonModalBody"></div>
      </div>
    </div>
  </div>

  <div class="modal fade product-detail-modal" id="productDetailModal" tabindex="-1" aria-labelledby="productDetailTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <div>
            <p class="modal-kicker">Maya's recommendation</p>
            <h2 class="modal-title" id="productDetailTitle">Product details</h2>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body" id="productDetailBody"></div>
      </div>
    </div>
  </div>

  <div class="modal fade delivery-modal" id="deliveryModal" tabindex="-1" aria-labelledby="deliveryModalTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <div class="delivery-modal-head">
            <img data-asset="mayaHead" alt="Maya delivery assistant">
            <div>
              <p class="modal-kicker">Maya Delivery Care</p>
              <h2 class="modal-title" id="deliveryModalTitle">Before I arrange delivery</h2>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <section class="delivery-consent" id="deliveryConsentStep">
            <p>I will only use these details to check delivery and complete your Kapruka order. I will not save them unless you allow Shopping Twin memory.</p>
            <div class="delivery-consent-actions">
              <button type="button" class="delivery-primary-btn" id="deliveryAgreeBtn"><i class="bi bi-shield-check"></i> Agree & Continue</button>
              <button type="button" class="delivery-secondary-btn" data-bs-dismiss="modal">Cancel</button>
            </div>
          </section>

          <form class="delivery-form d-none" id="deliveryForm" novalidate>
            <div class="delivery-grid">
              <label>
                <span>Recipient name</span>
                <input class="form-control" name="recipient_name" type="text" placeholder="Amma" required>
                <small class="invalid-feedback">Recipient name is required.</small>
              </label>
              <label>
                <span>Phone number</span>
                <input class="form-control" name="phone" type="tel" placeholder="0771234567" required>
                <small class="invalid-feedback">Use a valid Sri Lankan phone number.</small>
              </label>
              <label>
                <span>City</span>
                <input class="form-control" name="city" type="text" placeholder="Colombo" required>
                <small class="invalid-feedback">City is required.</small>
              </label>
              <label>
                <span>Delivery date</span>
                <input class="form-control" name="date" type="text" placeholder="tomorrow" required>
                <small class="invalid-feedback">Delivery date is required.</small>
              </label>
              <label class="delivery-wide">
                <span>Full address</span>
                <textarea class="form-control" name="address" rows="3" placeholder="No. 12, Rajagiriya" required></textarea>
                <small class="invalid-feedback">Full address is required.</small>
              </label>
              <label class="delivery-wide">
                <span>Gift message</span>
                <textarea class="form-control" name="gift_message" rows="3" placeholder="Happy Birthday Amma â¤ï¸"></textarea>
              </label>
            </div>
            <button type="submit" class="delivery-primary-btn w-100"><i class="bi bi-truck"></i> Check Delivery Availability</button>
          </form>

          <section class="delivery-status d-none" id="deliveryStatus" aria-live="polite"></section>
        </div>
      </div>
    </div>
  </div>

  <div class="modal fade life-planner-modal" id="lifePlannerModal" tabindex="-1" aria-labelledby="lifePlannerTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-xl">
      <div class="modal-content">
        <div class="modal-header">
          <div class="delivery-modal-head">
            <img data-asset="mayaHead" alt="Maya life event planner">
            <div>
              <p class="modal-kicker">Life Event Shopping Planner</p>
              <h2 class="modal-title" id="lifePlannerTitle">Tell Maya the moment you are planning</h2>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <section class="life-planner-intro">
            <i class="bi bi-chat-heart-fill"></i>
            <div>
              <h3>I will ask only what helps me choose warmly.</h3>
              <p>Share the event, person, budget, city, date, and mood. Then I will build a thoughtful Kapruka plan and bring live product options.</p>
            </div>
          </section>

          <form class="life-planner-form" id="lifePlannerForm" novalidate>
            <div class="life-planner-grid">
              <label>
                <span>Event type</span>
                <select class="form-select" name="event_type" required>
                  <option value="">Choose event</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Wedding</option>
                  <option>New baby</option>
                  <option>Graduation</option>
                  <option>Valentine</option>
                  <option>Get well soon</option>
                  <option>Corporate gift</option>
                </select>
                <small class="invalid-feedback">Choose the event.</small>
              </label>

              <label>
                <span>Recipient</span>
                <select class="form-select" name="recipient" data-custom-select="recipient" required>
                  <option value="">Choose recipient</option>
                  <option>Amma</option>
                  <option>Father</option>
                  <option>Wife</option>
                  <option>Husband</option>
                  <option>Friend</option>
                  <option>Child</option>
                  <option>Client</option>
                  <option>Teacher</option>
                  <option value="Custom">Custom</option>
                </select>
                <input class="form-control d-none" name="recipient_custom" type="text" placeholder="Who is this for?">
                <small class="invalid-feedback">Choose or type the recipient.</small>
              </label>

              <label>
                <span>Budget</span>
                <select class="form-select" name="budget" data-custom-select="budget" required>
                  <option value="">Choose budget</option>
                  <option value="5000">Rs. 5,000</option>
                  <option value="10000">Rs. 10,000</option>
                  <option value="15000">Rs. 15,000</option>
                  <option value="25000">Rs. 25,000</option>
                  <option value="Custom">Custom</option>
                </select>
                <input class="form-control d-none" name="budget_custom" type="number" min="1000" step="500" placeholder="Enter amount in LKR">
                <small class="invalid-feedback">Choose or type a budget.</small>
              </label>

              <label>
                <span>City</span>
                <select class="form-select" name="city" data-custom-select="city" required>
                  <option value="">Choose city</option>
                  <option>Colombo</option>
                  <option>Kandy</option>
                  <option>Galle</option>
                  <option>Jaffna</option>
                  <option value="Custom">Custom</option>
                </select>
                <input class="form-control d-none" name="city_custom" type="text" placeholder="Delivery city">
                <small class="invalid-feedback">Choose or type the city.</small>
              </label>

              <label>
                <span>Delivery date</span>
                <input class="form-control" name="delivery_date" type="date" required>
                <small class="invalid-feedback">Choose a delivery date.</small>
              </label>

              <label>
                <span>Mood</span>
                <select class="form-select" name="mood" required>
                  <option value="">Choose mood</option>
                  <option>Emotional</option>
                  <option>Luxury</option>
                  <option>Simple</option>
                  <option>Romantic</option>
                  <option>Family</option>
                  <option>Premium</option>
                </select>
                <small class="invalid-feedback">Choose the feeling.</small>
              </label>
            </div>

            <div class="life-planner-note">
              <i class="bi bi-stars"></i>
              <span>Maya will turn this into a human gift plan, not just a product search.</span>
            </div>

            <button type="submit" class="delivery-primary-btn w-100">
              <i class="bi bi-magic"></i> Ask Maya to Plan This Gift
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>

  <div class="modal fade checkout-ready-modal" id="checkoutReadyModal" tabindex="-1" aria-labelledby="checkoutReadyTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <div class="delivery-modal-head">
            <img data-asset="mayaHead" alt="Maya checkout assistant">
            <div>
              <p class="modal-kicker">Secure Kapruka Checkout</p>
              <h2 class="modal-title" id="checkoutReadyTitle">Your gift is ready</h2>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body" id="checkoutReadyBody"></div>
      </div>
    </div>
  </div>

  <div class="modal fade auth-modal" id="authModal" tabindex="-1" aria-labelledby="authModalTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <div class="delivery-modal-head">
            <img data-asset="mayaHead" alt="Kapruka account assistant">
            <div>
              <p class="modal-kicker">Kapruka Account</p>
              <h2 class="modal-title" id="authModalTitle">Welcome back</h2>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <div class="auth-tabs" role="tablist" aria-label="Account mode">
            <button type="button" class="active" data-auth-tab="login">Login</button>
            <button type="button" data-auth-tab="signup">Sign up</button>
          </div>

          <form class="auth-form" id="fakeLoginForm" novalidate>
            <label>
              <span>Email or mobile</span>
              <input class="form-control" name="login_id" type="text" placeholder="zaeem@example.com" autocomplete="username" required>
            </label>
            <label>
              <span>Password</span>
              <input class="form-control" name="password" type="password" placeholder="Any password works" autocomplete="current-password" required>
            </label>
            <button class="delivery-primary-btn w-100" type="submit"><i class="bi bi-box-arrow-in-right"></i> Login</button>
          </form>

          <form class="auth-form d-none" id="fakeSignupForm" novalidate>
            <label>
              <span>Name</span>
              <input class="form-control" name="name" type="text" placeholder="Zaeem" autocomplete="name" required>
            </label>
            <label>
              <span>Email</span>
              <input class="form-control" name="email" type="email" placeholder="zaeem@example.com" autocomplete="email" required>
            </label>
            <label>
              <span>Password</span>
              <input class="form-control" name="password" type="password" placeholder="Create any password" autocomplete="new-password" required>
            </label>
            <button class="delivery-primary-btn w-100" type="submit"><i class="bi bi-person-check"></i> Create new account</button>
          </form>

          <p class="auth-note" id="authMessage" aria-live="polite">Demo only. No real account is created.</p>
        </div>
      </div>
    </div>
  </div>

  <div class="toast-container position-fixed top-0 end-0 p-3">
    <div id="appToast" class="toast app-toast" role="status" aria-live="polite" aria-atomic="true">
      <div class="toast-body"></div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script>
    window.APP_CONFIG = {
      apiBase: "api",
      appName: "Kapruka Gift Genie",
      assistantName: "Maya"
    };
  </script>
  <script src="assets/js/api.js?v=20260703-compare-fix1"></script>
  <script src="assets/js/script.js?v=20260705-dark-responsive4"></script>
</body>
</html>
