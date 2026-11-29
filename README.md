# SupportAI — AI-Powered Customer Support Automation

SupportAI is a web-based customer-support prototype that sends customer requests to an n8n workflow. The workflow retrieves feature configuration from Flagsmith, chooses an AI model and support route, and returns a generated response to the website.

> **Submission honesty note:** This repository is a submission-ready starter package and a clean reference frontend. Before publishing, replace the placeholder webhook URL with your own production webhook URL and add your actual n8n workflow export/screenshots. Never commit API keys, Flagsmith environment keys, credentials, or private webhook URLs.

## What it demonstrates

- Customer support form with customer name, optional order ID, and message.
- n8n webhook integration using JSON.
- Flagsmith feature flags:
  - `ai_agent_enabled` — controls whether AI processing is allowed.
  - `use_advanced_ai` — selects GPT-6 Astra or GPT-5 mini in the workflow.
  - `premium_support` — selects Premium or Standard support routing.
  - `show_demo_button` — controls whether the demo button is shown in the UI.
- Response display for `ai_response`, `support_level`, `priority`, and `selected_model`.

## Architecture

```mermaid
flowchart TD
    A[Customer] --> B[SupportAI Website]
    B -->|POST customer_name, order_id, customer_message| C[n8n Webhook]
    C --> D[Flagsmith API]
    D --> E[JavaScript flag normalization]
    E --> F{AI enabled?}
    F -->|No| G[AI disabled response path]
    F -->|Yes| H{Advanced model?}
    H -->|Yes| I[GPT-6 Astra Agent]
    H -->|No| J[GPT-5 mini Agent]
    I --> K{Premium support?}
    J --> K
    K -->|Yes| L[Premium response path]
    K -->|No| M[Standard response path]
    G --> N[Respond to Webhook]
    L --> N
    M --> N
    N -->|JSON response| B
```

## Project structure

```text
SupportAI-Hackathon-Submission/
├── README.md
├── .gitignore
├── website/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── config.js
└── docs/
    ├── ARCHITECTURE.md
    └── DEMO-VIDEO-SCRIPT.md
```

## Run locally

1. Install Visual Studio Code (optional) and the **Live Server** extension, or use any static local web server.
2. Copy `website/config.local.example.js` to `website/config.local.js`.
3. Set `WEBHOOK_URL` in `config.local.js` to your n8n **production** webhook URL. Do not use `/webhook-test/` for a public demo. `config.local.js` is ignored by Git so it is not committed.
4. Open `website/index.html` through Live Server.
5. Submit a test request and verify the n8n execution and website response.
6. If you deploy the static site, configure a protected server-side proxy or appropriate webhook protections; browser-side configuration is visible to visitors.

Example production URL format:

```text
https://YOUR-N8N-HOST/webhook/customer-support
```

## n8n response contract

The website expects the webhook to return JSON similar to:

```json
{
  "customer_name": "Rahul",
  "ai_response": "Thanks for contacting support...",
  "support_level": "Standard",
  "priority": "Normal",
  "selected_model": "GPT-5 mini",
  "show_demo_button": false,
  "timestamp": "2026-11-29T17:46:43.380+05:30"
}
```

`show_demo_button` must be a Boolean (`true` or `false`). For the Flagsmith multivariate flag used in this project, the workflow should use the feature state's `enabled` field for visibility, not the `feature_state_value` payload. The tested Code node logic is:

```javascript
const items = $input.all();
const flags = {};

for (const item of items) {
  const feature = item.json.feature;
  const name = feature?.name;
  if (!name) continue;

  if (name === "show_demo_button") {
    flags.show_demo_button = item.json.enabled;
  } else {
    flags[name] = item.json.feature_state_value;
  }
}

return [{ json: flags }];
```

Adjust the code only if your actual Flagsmith response shape differs. Confirm the output in an n8n execution before changing production.

## Flagsmith setup

Create these feature flags in the correct Flagsmith project/environment:

| Flag | Type / purpose | Expected effect |
|---|---|---|
| `ai_agent_enabled` | Standard | `false` prevents AI agent execution |
| `use_advanced_ai` | Standard | `true` selects GPT-6 Astra; `false` selects GPT-5 mini |
| `premium_support` | Standard | `true` routes Premium; `false` routes Standard |
| `show_demo_button` | Multivariate in the tested setup | `enabled` controls button visibility |

The n8n workflow calls the Flagsmith API server-side. Keep the Flagsmith environment key in n8n credentials or a protected server-side variable. **Never put it in browser JavaScript.**

## n8n integration checklist

- [ ] Webhook trigger uses `POST` and path `customer-support`.
- [ ] Workflow retrieves Flagsmith flags server-side.
- [ ] Code node normalizes flags and correctly handles `show_demo_button`.
- [ ] AI-disabled branch prevents AI agent execution.
- [ ] Both AI model branches and both support-level branches reach the final response path.
- [ ] Respond to Webhook returns the final item as JSON.
- [ ] Both final branches include `show_demo_button`.
- [ ] Production webhook is active and CORS is configured for the deployed website origin.

## Security and limitations

- Do not expose API keys, Flagsmith environment keys, n8n credentials, or private webhook URLs in a public repository.
- Do not ask customers to submit passwords, OTPs, or full payment-card details.
- This is a prototype. The AI response does not independently access order databases or verify shipment/order status unless a trusted business-system integration is added.
- Human support escalation and verified order lookup are future improvements.
- No numerical time-saving claim or controlled A/B-test result is claimed because those measurements were not performed.

## Demo checklist

1. Submit a customer query from the website.
2. Show the generated response and returned metadata.
3. Show Flagsmith flags and explain the four controls.
4. Demonstrate the advanced-model toggle and support-tier toggle if the live setup is available.
5. Turn `show_demo_button` OFF, submit a fresh request, and show the button hidden.
6. Turn it ON and show the button visible.
7. Show the corresponding n8n execution.

## License

Choose a license before accepting external contributions. If you want a simple permissive license, add the MIT License and your preferred copyright holder.
