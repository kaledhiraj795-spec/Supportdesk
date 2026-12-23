# Day 25: n8n Ticket Notifications

## Setup (n8n 3.4.4, Community Edition)
    docker volume create n8n_data
    docker run -d --name n8n -p 127.0.0.1:5678:5678 --add-host=host.docker.internal:host-gateway -e GENERIC_TIMEZONE=Asia/Kolkata -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n:3.4.4
    docker network connect infra_default n8n

Mock channel (run inside this folder):

    docker run --rm -p 4000:4000 -v "${PWD}:/app" node:22-alpine node /app/mock.js

## Execution
Import the JSON files from the workflows folder, create Header Auth credentials
(X-API-Key for the webhook, Authorization for the API check), then publish the ticket workflow.
Set N8N_WEBHOOK_SECRET in the shell, then start the API with infra/compose.n8n.yml added.

## Integration status
Live ticket event from SupportDesk. Notification channel is a local mock.

## Tests (screenshots attached to the PR)
| Scenario | Result |
|---|---|
| P1 | 200, /urgent |
| P2 | 200, /urgent |
| P3 | 200, /standard |
| Missing title | 400 |
| Mock stopped | 502 |
| Real P1 ticket from SupportDesk | /urgent alert received |

## Troubleshooting
- 404 on /webhook-test: click Execute first.
- 404 on /webhook: publish the workflow.
- IF type error: marks was a String; changed to Number.
- API "Authentication required": corrected the test token in the credential.


