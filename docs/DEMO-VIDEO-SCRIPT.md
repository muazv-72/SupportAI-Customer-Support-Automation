# SupportAI demo video — target length 2:30

Record a real screen capture. Keep the browser zoom at 90–100%, close unrelated tabs, and do not show credentials or API keys.

## 0:00–0:20 — Problem
“Customer-support teams repeatedly answer common order and account questions. This creates delays and manual workload. SupportAI is a prototype that automates the first response while keeping model and support behaviour configurable.”

## 0:20–0:55 — Website
Show the SupportAI page. Enter a sample name, sample order ID, and a safe sample issue such as “My tracking page is not updating.” Submit it. Show the real response arriving.

## 0:55–1:20 — Explain the workflow
Switch to n8n. Show the webhook execution and the workflow stages: Flagsmith HTTP Request, JavaScript flag normalization, conditional routing, AI Agent, and Respond to Webhook. Do not reveal credentials.

## 1:20–2:05 — Show Flagsmith
Open the Flagsmith environment and show the four flags:
- `ai_agent_enabled`
- `use_advanced_ai`
- `premium_support`
- `show_demo_button`

Explain that n8n retrieves these flag states through the Flagsmith API. Show one controlled change and submit a fresh request to demonstrate the changed behaviour. For `show_demo_button`, show OFF (hidden) and ON (visible).

## 2:05–2:25 — Close
“SupportAI demonstrates how feature flags can control an AI customer-support workflow without editing application logic for every configuration change. The current prototype supports model selection, support-tier routing, an AI kill switch, and frontend demo visibility.”

## Recording and publishing
1. Use Windows Snipping Tool screen recording, OBS, or Loom.
2. Keep the recording under 3 minutes.
3. Upload to YouTube as **Unlisted** or Loom with public/unlisted access.
4. Open the link in a private/incognito browser to confirm judges can view it.
5. Paste the video URL into the submission form.

## Accuracy
Only show behaviours that work in the recording. Do not claim measured time savings, A/B-test results, live order-database access, or autonomous production changes unless those capabilities have actually been implemented and measured.
