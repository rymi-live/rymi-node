# @rymi/node

## Unreleased

- `agents.flowNumbers(agentId, { from, to })` returns exact counts of what an agent's flows did on its calls.

## 2.25.0 - 2027-01-02

- `agents.llmOptions()` also returns `disabled_models`: models Rymi switched off, each with `disabled_reason`.

## 2.24.0 - 2026-12-29

- `calls.end(callId)` now disconnects everyone on the call and hangs up the phone.
- `agents.placeTaskCall` takes `require_notices`: the call is refused unless its greeting says an AI is calling and for whom, and a recorded call plays the recording notice.
- `agents.placeTaskCall` takes `test: true`: with no `from_number`, it calls a phone you confirmed from a shared Rymi test number.

## 2.23.0 - 2026-12-24

- Knowledge sources can be shared by agents of a workspace: `agents.listWorkspaceKnowledgeSources`, `linkKnowledgeSource`, `unlinkKnowledgeSource`, `replaceKnowledgeSource` and `deleteWorkspaceKnowledgeSource`. `deleteKnowledgeSource(agentId, sourceId)` now keeps a source other agents use.
- `agents.create` with a `system_prompt` and no `advanced.prompt_mode` makes a `raw` agent that follows the text word for word. `persona` and `playbook` fields alone are written out as one `raw` prompt, which field updates rewrite until someone edits it. Send `prompt_mode: 'builder'` for the old behaviour.
- `calls.list` takes `agent_id`, `from`, `to`, `min_duration`, `max_duration`, `search` and `kind`, and `status` takes several values separated by commas.

## 2.22.0 - 2026-12-20

- `agents.clone(agentId, { workspaceId })` copies an agent into another workspace of the same account. The result carries `workspace_id`, where the copy landed.

## 2.21.0 - 2026-12-18

- `llm_provider` accepts `meta`, for Muse Realtime Voice with your own Meta key.
- `numbers.register` takes `sip_trunk_id` to add a number on your own SIP trunk.
- `agents.test(agentId)` tests the saved agent in text and returns a pass/fail list. Also `startTest`, `getTestRun`, `listTests`, `addTestFromCall` and `deleteTest`.

## 2.20.0 - 2026-12-14

- `keys.createPublishable` takes `allowed_origins`, and `keys.updatePublishable(id, { allowed_origins })` changes the websites a publishable key works on.
- `campaigns.results(campaignId)` returns one row per person: contact details, latest outcome, call summary and the answers captured on the call.

## 2.19.0

- `telephony.requestLine` takes `financial_services` (India: is the business a bank, NBFC, insurer or other financial service). The response adds `financial_services`, and `financial_services_question` while an Indian line has no answer.

## 2.18.1

- `listManagedSkuVoices` voices no longer carry `name`; set the agent's `voice` to a voice's `id`.

## 2.18.0

- `rymi.agents.listManagedSkuVoices(skuId, { language })` lists the voices a managed agent on that SKU can switch to. With a secret key, `listManagedSkus()` no longer returns each SKU's models, fallbacks or default voice, and `agents.retrieve` / `agents.list` leave a managed agent's models out.

## 2.17.0

- `rymi.agents.listManagedSkus()` lists the managed SKUs the workspace can use. `create` accepts `agent_kind` and `managed_sku_id`, and `rymi.agents.applyManagedSku(id, { managed_sku_id })` moves an existing agent onto a SKU.

## 2.16.1

- `Call.provider_cost` and `provider_cost_breakdown` are typed `| null`: the API returns `null` for calls on a managed agent.

## 2.16.0

- `rymi.telephony.releaseLine()` releases your Rymi number and stops its rental. `line()` returns `terms_current`, false when the Phone Number Terms changed since you accepted them.
- `rymi.telephony.submitLineKyc()` takes `document.document_type_id`, and `line()` returns `kyc_documents` (one entry per document the carrier requires for India lines).
- `rymi.telephony.activateLine({ agent_id })` buys your Rymi line's number, attaches it to a published agent and charges the first month from credits. `rymi.telephony.line()` now returns `available`, `activation_agent_id` and `monthly_rental_credits`.

## 2.15.0

- `billing.downgradePlan` takes the new plan ids: `'free' | 'solo' | 'team'` (Starter and Business were removed; monthly plans are Solo, Team and Scale).
- The client warns when constructed in a browser (a secret key there is visible to every visitor). `dangerouslyAllowBrowser: true` silences it.
- `contacts.get / update / delete / updateConsent` encode the contact id in the path, so an id like `../agents/<id>` can no longer re-target the request.

## 2.14.0

- Encode all call, campaign, webhook, and agent path ID parameters with `encodeURIComponent`.

## 2.13.0

- `rymi.bugReports.create / list / retrieve`: report a bug and follow its review status (`pending_review` → `approved` → `fixed`).

## 2.12.0

- `billing.listPlans()`, `billing.getPlan()`, `billing.cancelPlan()` and `billing.downgradePlan({ plan_id })` for monthly plans. `listPlans`, `cancelPlan` and `downgradePlan` return 404 until monthly plans go on sale.

## 2.11.0

- Phone line from Rymi: `telephony.line()`, `telephony.requestLine({ country, handoff })`, `telephony.acceptLineTerms()` and `telephony.submitLineKyc({ fields, document, submit })`.
- `agents.pendingPublish(agentId)` returns the latest held edit for an agent on a phone line from Rymi.
- `contacts.recordConsent({ phone, source, consent_text })` records voice consent by phone number and appends a `consent_events` audit row.

## 2.10.0

- `phoneConfirmation.requestCode({ phone })` sends a WhatsApp code to a shared-test-line destination. `phoneConfirmation.status` also reports a code that is waiting. A person types the code at `entry_url`; no secret key can submit one.
- `RymiError.retryAfter` carries the API's `retry_after` seconds.

## 2.9.0

- `phoneConfirmation.start({ phone })` and `phoneConfirmation.status(phone)` start and check WhatsApp confirmation for a shared-test-line destination. `start` does not confirm the number.
- API errors use the response `message` when the body has one, and `error` otherwise.

## 2.8.0

- `calls.create` takes `test: true`. Rymi stores the call as a test (`metadata.source` `mcp_test`), caps it at 5 minutes, and dials from the shared test number when you omit `from_number`. The destination must be a number you confirmed on WhatsApp. Publishable keys cannot use it.

## 2.7.2

- Includes `background_sound`, `background_sound_volume`, `background_sound_url`, and `voice_focus` in `AgentAdvancedConfig` (`AGENT_CONFIG_SCHEMA_VERSION = '2026-10-23'`).

## 2.7.1

- `calls.addParticipants` documents adding one or more participants to a live call.

## 2.7.0

- **Breaking:** `Workspace.role` and `WorkspaceMember.role` no longer include `'owner'`. Workspace roles are `admin`, `editor`, `client` and `viewer`; `Workspace.role` is `null` for a Billing member with no workspace role.
- **Breaking:** `billing.setAutoRecharge`, `billing.setAlerts` and `billing.setCountry` return `403` for every API key. Top up and change billing in Studio.
- Accounts and scoped keys: `accounts.list`, `get`, `update`, `members`, and `workspaces`; `keys.create({ kind, scopes, label })` and `keys.self()`.
- `workspaces.create({ account })` creates the workspace in that account. `accounts.members.update` returns `{ member: { user_id, role } }`, with no `email`.

## 2.6.0

- `workspaces.delete(id)` deletes an empty workspace. Owner only, never your first workspace (`400` `cannot_delete_primary`); `409` `workspace_not_empty` lists the `blockers`.

## 2.5.0

- `withWorkspace(id)` returns a client that sends `Rymi-Workspace` on every request.
- Compliance settings: `compliance.getSettings`, `updateSettings`, and `previewSettings`.
- `billing.setCountry` sets the billing country. Locked after the first paid invoice (`409` `billing_country_locked`).

## 2.4.0

- `workspaces.create({ name, parent })` makes a client workspace of an agency workspace you
  run; the agency pays for its calls. `workspaces.update(id, { spend_cap_cents_monthly })`
  caps a client's monthly spend in credits.
- New `workspaces.usage(id, { month })` (calls, minutes and credits for a month) and
  `listMembers`, `addMember`, `removeMember`.

## 2.3.0

- New `workspace` client option (or the `RYMI_WORKSPACE` environment variable): every
  request acts in that workspace by sending the `Rymi-Workspace` header. Without it, a
  request acts in the key's own workspace, as before.
- New `workspaces` resource: `list()` (marks the current one), `create({ name,
  operating_country })` and `update(id, { name, operating_country })`.

## 2.2.0

- New `campaigns.intake` resource for a campaign's lead-intake URL: `get(id)`,
  `set(id, { assume_voice_consent, default_country })` (returns `url` once, on create),
  `rotate(id)` (new URL; the old one stops accepting leads) and `disable(id)`.

## 2.1.0

- New share-link methods on `agents`: `getShareLink(agentId)`,
  `setShareLink(agentId, settings)` (create or update: `enabled`, `minutes_limit`,
  `max_call_seconds`, `max_concurrent`, `calls_per_ip_hour`) and
  `regenerateShareLink(agentId)` (new URL; the old one stops working).
- `agents.create()` / `agents.update()` accept `tools` (the full bindings array;
  build it from a fresh `retrieve()`), and `Agent` now types `tools`.
- New `toolSecrets` resource: `list()`, `set(name, { value, host })`, `delete(name)`
  for API-tool header secrets referenced as `{{secrets.NAME}}`.

## 2.0.0

- Removed the four-tier role pricing from cost estimation. `billing.estimate()`
  now takes `{ stt_model, llm_model, tts_model, duration_seconds }` instead of a
  `tier`, matching the two-track pricing model (managed SKUs vs custom agents at
  component cost + $0.02/min). The old `tier` argument was already ignored by the
  server.
- Removed the `role` parameter from `agents.previewStack()` / `PreviewStackParams`.
  The stack-preview endpoint resolves stacks from languages and provider config;
  the `role` argument was unused.
