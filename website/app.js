const form = document.getElementById("supportForm");
const sendButton = document.getElementById("sendButton");
const formStatus = document.getElementById("formStatus");
const emptyState = document.getElementById("emptyState");
const responseContent = document.getElementById("responseContent");
const demoButton = document.getElementById("demoButton");
let lastResponseText = "";

function normalizeResponse(data) {
  if (Array.isArray(data)) return data[0] || {};
  return data || {};
}

function showResponse(data) {
  const result = normalizeResponse(data);
  const answer = result.ai_response || result.output || result.message;
  if (!answer) throw new Error("The workflow responded, but no ai_response field was found.");

  lastResponseText = String(answer);
  document.getElementById("aiResponse").textContent = lastResponseText;
  document.getElementById("supportLevel").textContent = result.support_level || "—";
  document.getElementById("priority").textContent = result.priority || "—";
  document.getElementById("selectedModel").textContent = result.selected_model || "—";
  // Only a real Boolean true shows the demo button. Missing/false hides it.
  demoButton.hidden = result.show_demo_button !== true;
  emptyState.hidden = true;
  responseContent.hidden = false;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const config = window.SUPPORTAI_CONFIG || {};
  const webhookUrl = config.WEBHOOK_URL;
  if (!webhookUrl || webhookUrl.includes("PASTE_YOUR_")) {
    formStatus.textContent = "Configure the n8n production webhook URL in website/config.js first.";
    return;
  }

  const payload = {
    customer_name: document.getElementById("customerName").value.trim(),
    order_id: document.getElementById("orderId").value.trim(),
    customer_message: document.getElementById("customerMessage").value.trim()
  };
  if (!payload.customer_name || !payload.customer_message) return;

  sendButton.disabled = true;
  sendButton.querySelector("span").textContent = "Sending…";
  formStatus.textContent = "Connecting to the support workflow…";
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`Workflow returned HTTP ${response.status}.`);
    const data = await response.json();
    showResponse(data);
    formStatus.textContent = "Your support response is ready.";
  } catch (error) {
    formStatus.textContent = `We couldn't complete the request: ${error.message} Check the webhook URL, workflow activation, and CORS settings.`;
  } finally {
    sendButton.disabled = false;
    sendButton.querySelector("span").textContent = "Send message";
  }
});

document.getElementById("resetButton").addEventListener("click", () => {
  form.reset();
  responseContent.hidden = true;
  emptyState.hidden = false;
  formStatus.textContent = "Ready for another request.";
  lastResponseText = "";
});
document.getElementById("copyButton").addEventListener("click", async () => {
  if (!lastResponseText) return;
  try {
    await navigator.clipboard.writeText(lastResponseText);
    formStatus.textContent = "Response copied.";
  } catch {
    formStatus.textContent = "Copy was blocked by this browser.";
  }
});
demoButton.addEventListener("click", () => {
  document.getElementById("customerMessage").value = "My order tracking page is not showing any updates. Can you help?";
  document.getElementById("customerMessage").focus();
});
