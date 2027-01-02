<div align="center">

# @rymi/node

### The official Node.js SDK for [**Rymi**](https://rymi.live) — ship production AI voice agents in minutes.

Create and manage voice agents, attach phone numbers, place and observe calls, wire up knowledge sources, track usage, run evals, and verify webhooks — all from server-side JavaScript or TypeScript.

[![npm version](https://img.shields.io/npm/v/@rymi/node?color=6366f1&label=npm&logo=npm)](https://www.npmjs.com/package/@rymi/node)
[![npm downloads](https://img.shields.io/npm/dm/@rymi/node?color=8b5cf6&logo=npm)](https://www.npmjs.com/package/@rymi/node)
[![types](https://img.shields.io/npm/types/@rymi/node?color=22d3ee&logo=typescript)](https://www.npmjs.com/package/@rymi/node)
[![license](https://img.shields.io/badge/license-MIT-22d3ee)](./LICENSE)

[**Documentation**](https://docs.rymi.live/api/sdk-node) · [**API Reference**](https://docs.rymi.live) · [**Dashboard**](https://rymi.live) · [**Python SDK**](https://pypi.org/project/rymi/) · [**MCP Server**](https://www.npmjs.com/package/@rymi/mcp)

</div>

---

## ✨ Why Rymi

|   | |
|---|---|
| 🎙️ **Voice agents** | Full STT → LLM → TTS stack control, per-channel fallbacks, and multi-language / bilingual support out of the box. |
| ☎️ **Telephony** | Attach numbers, place outbound calls over PSTN, and observe live calls in real time. |
| 📚 **Knowledge** | Ground agents in your own docs and data with managed knowledge sources. |
| 📊 **Usage & evals** | Track minutes and spend, then run evaluations to keep quality high. |
| 🔒 **Typed & safe** | First-class TypeScript types and built-in webhook signature verification. |

## 📦 Installation

```bash
npm install @rymi/node
# or
pnpm add @rymi/node
# or
yarn add @rymi/node
```

## 🚀 Quickstart

```typescript
import { Rymi } from '@rymi/node';

const rymi = new Rymi({ apiKey: process.env.RYMI_API_KEY });
// Optional: act in another workspace you can reach.
// const rymi = new Rymi({ apiKey: process.env.RYMI_API_KEY, workspace: 'workspace-id' });
// Or set RYMI_WORKSPACE. The client sends it as the Rymi-Workspace header.

// Create a voice agent
const agent = await rymi.agents.create({
    name: 'Support',
    system_prompt: 'You are a helpful support agent for Acme Corp.',
    voice: 'Aoede',
});

// Start an outbound call
const call = await rymi.calls.create({
    agent_id: agent.id,
    participants: [{ transport: 'pstn', identity: '+15551234567', from_number: '+15559876543' }],
});
```

> **Tip:** Set `RYMI_API_KEY` in your environment and the client picks it up automatically — never hard-code secret keys or ship them to the browser.

## 🧩 Resources

The client exposes one namespace per resource group:

| Namespace | What it does |
|-----------|--------------|
| `agents` | Create, update, clone, and configure voice agents; `clone(id, { workspaceId })` copies one into a client workspace of the same account; `pendingPublish(id)` shows a held edit on a phone line from Rymi; `flowNumbers(id)` counts what its flows did on calls |
| `calls` | Place, list, and observe calls; fetch transcripts and recordings |
| `phoneConfirmation` | `start({ phone })`, `requestCode({ phone })` and `status(phone)` for a shared-test-line destination. `start` returns the WhatsApp link. The phone confirms it by sending the message |
| `numbers` | Register and attach phone numbers |
| `telephony` | Inspect carrier status and provisioned numbers; for a phone line from Rymi, `line()`, `requestLine({ country })`, `acceptLineTerms()` and `submitLineKyc({ fields, document, submit })` |
| `keys` | Create a secret key (`create({ kind, scopes, label })`, response field `key`) and read it (`self()`). Also manage publishable keys |
| `billing` | Usage summaries, balance, `setCountry` (billing country, locked after the first paid invoice), and monthly plans: `listPlans`, `getPlan`, `cancelPlan`, `downgradePlan` |
| `templates` | Prebuilt agent templates |
| `webhooks` | Create webhooks and verify incoming signatures |
| `dnc` | Do-not-call list management |
| `campaigns` | Outbound/inbound calling campaigns: members, launch/pause, reports, per-person results, improvement suggestions, inbound routes, and the lead-intake URL (`campaigns.intake`) |
| `contacts` | Contacts and per-channel consent; `recordConsent({ phone, source, consent_text })` records voice consent by phone number |
| `compliance` | Attestations, plus workspace settings: `getSettings`, `updateSettings`, `previewSettings` |
| `bugReports` | Report a bug and follow its review status: `create`, `list`, `retrieve` |
| `toolSecrets` | Secrets for API-tool headers, referenced as `{{secrets.NAME}}` |
| `accounts` | List and rename accounts; `members.list`, `members.add`, `members.update`, `members.remove`; `workspaces(id)` for this month's calls, minutes, and credits |
| `workspaces` | List, create, update, and delete empty workspaces (`delete(id)`, account Owner; `cannot_delete_primary` for the primary). `usage(id, { month })`; `listMembers`, `addMember` (`admin`, `editor`, `client`, `viewer`), `removeMember`. Pass `workspace` (or `RYMI_WORKSPACE`), or call `withWorkspace(id)`. An account key may name any workspace in its account |

## 📖 Documentation

Full reference and guides: [**docs.rymi.live/api/sdk-node**](https://docs.rymi.live/api/sdk-node)

## 📄 License

[MIT](./LICENSE) © Rymi
