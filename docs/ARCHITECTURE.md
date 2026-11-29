# SupportAI architecture

```mermaid
flowchart LR
    U[Customer] -->|Support request| W[SupportAI web UI]
    W -->|POST JSON| N[n8n Webhook]
    N --> F[Flagsmith API]
    F --> C[Normalize feature flags]
    C --> A{AI enabled?}
    A -->|No| R[No-AI / fallback path]
    A -->|Yes| M{Advanced model?}
    M -->|Yes| G6[GPT-6 Astra]
    M -->|No| G5[GPT-5 mini]
    G6 --> P{Premium support?}
    G5 --> P
    P -->|Yes| PR[Premium response]
    P -->|No| ST[Standard response]
    R --> J[Respond to Webhook: JSON]
    PR --> J
    ST --> J
    J --> W
```

## Feature flags

- `ai_agent_enabled`: kill switch for AI processing.
- `use_advanced_ai`: chooses the configured advanced or standard model path.
- `premium_support`: selects the support tier.
- `show_demo_button`: controls a UI affordance; the final webhook response returns a Boolean.

## Runtime sequence

1. Browser submits customer fields to the n8n webhook.
2. n8n fetches current feature states from Flagsmith.
3. A Code node normalizes the response.
4. IF nodes route the request based on feature values.
5. The selected AI Agent generates a support reply.
6. The final branch returns a JSON item through Respond to Webhook.
7. Browser renders the answer and metadata.
