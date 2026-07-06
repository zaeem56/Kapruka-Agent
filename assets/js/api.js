(function () {
  "use strict";

  const SAFE_ERROR = {
    success: false,
    message: "Something went wrong. Please try again."
  };

  function safeError() {
    return { ...SAFE_ERROR };
  }

  function getApiBase() {
    const config = window.APP_CONFIG || {};
    return String(config.apiBase || "api").replace(/\/+$/, "");
  }

  async function apiPost(endpoint, payload) {
    try {
      const cleanEndpoint = String(endpoint || "").replace(/^\/+/, "");
      const response = await fetch(`${getApiBase()}/${cleanEndpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload || {})
      });

      const data = await response.json().catch(() => null);
      if (!data || typeof data !== "object") {
        return safeError();
      }

      return response.ok ? data : { ...safeError(), ...data };
    } catch (error) {
      return safeError();
    }
  }

  function sendChatMessage(message, context = {}) {
    return apiPost("chat.php", { message, context });
  }

  function searchProducts(payload) {
    return apiPost("search-products.php", payload);
  }

  function buildSetup(payload) {
    return apiPost("build-setup.php", payload);
  }

  function cartAction(action, product = null, quantity = null, productId = null) {
    return apiPost("cart.php", { action, product, quantity, product_id: productId });
  }

  function checkDelivery(deliveryDetails) {
    return apiPost("check-delivery.php", deliveryDetails);
  }

  function createOrder(delivery, coupon = "") {
    return apiPost("create-order.php", { delivery, coupon });
  }

  function applyCoupon(coupon) {
    return apiPost("coupon.php", { coupon });
  }

  function updateMemory(data) {
    return apiPost("memory.php", { action: "update", data });
  }

  function getMemory() {
    return apiPost("memory.php", { action: "get" });
  }

  function consentMemory(data = {}) {
    return apiPost("memory.php", { action: "consent", data });
  }

  function clearMemory() {
    return apiPost("memory.php", { action: "clear" });
  }

  function checkCompatibility(cart) {
    return apiPost("compatibility.php", { cart });
  }

  function runNegotiator(targetBudget = 10000) {
    return apiPost("negotiator.php", { target_budget: targetBudget });
  }

  function acceptNegotiation() {
    return apiPost("negotiator.php", { action: "accept" });
  }

  function checkProductSafety(product) {
    return apiPost("scam-detector.php", { product });
  }

  function getSocialProof(product) {
    return apiPost("social-proof.php", { product });
  }

  function futurePredictor(current_context = {}, cart = []) {
    return apiPost("future-predictor.php", { current_context, cart });
  }

  function budgetAdvisor(payload) {
    return apiPost("budget-advisor.php", payload);
  }

  window.KaprukaAPI = {
    apiPost,
    sendChatMessage,
    searchProducts,
    buildSetup,
    cartAction,
    checkDelivery,
    createOrder,
    applyCoupon,
    updateMemory,
    getMemory,
    consentMemory,
    clearMemory,
    checkCompatibility,
    runNegotiator,
    acceptNegotiation,
    checkProductSafety,
    getSocialProof,
    futurePredictor,
    budgetAdvisor
  };
})();
