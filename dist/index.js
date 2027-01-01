"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AccountsResource: () => AccountsResource,
  AgentsResource: () => AgentsResource,
  BillingResource: () => BillingResource,
  BugReportsResource: () => BugReportsResource,
  CallsResource: () => CallsResource,
  CampaignsResource: () => CampaignsResource,
  ComplianceResource: () => ComplianceResource,
  ContactsResource: () => ContactsResource,
  DncResource: () => DncResource,
  KeysResource: () => KeysResource,
  NumbersResource: () => NumbersResource,
  PhoneConfirmationResource: () => PhoneConfirmationResource,
  Rymi: () => Rymi,
  RymiClient: () => RymiClient,
  RymiError: () => RymiError,
  TelephonyResource: () => TelephonyResource,
  TemplatesResource: () => TemplatesResource,
  ToolSecretsResource: () => ToolSecretsResource,
  WebhooksResource: () => WebhooksResource,
  WorkspacesResource: () => WorkspacesResource,
  apiErrorBody: () => apiErrorBody,
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);

// src/client.ts
function apiErrorBody(data, fallback) {
  if (typeof data === "string" && data) return { message: data };
  if (!data || typeof data !== "object") return { message: fallback };
  const body = data;
  const message = typeof body.message === "string" && body.message ? body.message : typeof body.error === "string" && body.error ? body.error : fallback;
  return {
    message,
    code: typeof body.code === "string" ? body.code : void 0,
    ...typeof body.retry_after === "number" ? { retryAfter: body.retry_after } : {}
  };
}
var RymiError = class extends Error {
  status;
  code;
  /** Seconds to wait, when the API sent a cooldown. */
  retryAfter;
  constructor(message, status, code, retryAfter) {
    super(message);
    this.name = "RymiError";
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
};
var RymiClient = class {
  apiKey;
  baseURL;
  fetchImpl;
  workspace;
  constructor(options) {
    const key = options?.apiKey || (typeof process !== "undefined" ? process.env.RYMI_API_KEY : void 0);
    if (!key) {
      throw new Error("The Rymi API Key must be set either by passing `apiKey` to the client or setting the `RYMI_API_KEY` environment variable.");
    }
    this.apiKey = key;
    const g = globalThis;
    if (typeof g.window !== "undefined" && typeof g.document !== "undefined" && !options?.dangerouslyAllowBrowser) {
      console.warn(
        "[Rymi] RymiClient is running in a browser. Secret keys (rymi_...) give full account access; keep them on your server and use a publishable key with @rymi/web in the browser. Pass dangerouslyAllowBrowser: true to silence this warning."
      );
    }
    this.baseURL = options?.baseURL || "https://api.rymi.live/v1";
    this.fetchImpl = options?.fetch ?? globalThis.fetch;
    if (this.baseURL.endsWith("/")) {
      this.baseURL = this.baseURL.slice(0, -1);
    }
    this.workspace = options?.workspace || (typeof process !== "undefined" ? process.env.RYMI_WORKSPACE : void 0) || void 0;
  }
  async request(method, path, body) {
    const url = `${this.baseURL}${path.startsWith("/") ? path : `/${path}`}`;
    const headers = {
      "Authorization": `Bearer ${this.apiKey}`,
      "Accept": "application/json",
      "User-Agent": "rymi-node/1.0.0"
    };
    if (this.workspace) headers["Rymi-Workspace"] = this.workspace;
    const init = {
      method,
      headers
    };
    if (body) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(body);
    }
    try {
      const response = await this.fetchImpl(url, init);
      const isJson = response.headers.get("content-type")?.includes("application/json");
      const data = isJson ? await response.json() : await response.text();
      if (!response.ok) {
        const parsed = apiErrorBody(data, response.statusText);
        throw new RymiError(parsed.message, response.status, parsed.code, parsed.retryAfter);
      }
      return data;
    } catch (error) {
      if (error instanceof RymiError) {
        throw error;
      }
      throw new RymiError(`Network Error: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  get(path) {
    return this.request("GET", path);
  }
  post(path, body) {
    return this.request("POST", path, body);
  }
  put(path, body) {
    return this.request("PUT", path, body);
  }
  patch(path, body) {
    return this.request("PATCH", path, body);
  }
  delete(path) {
    return this.request("DELETE", path);
  }
};

// src/resources/agents.ts
function normalizeAgentPayload(data) {
  const { prompt, ...rest } = data;
  return {
    ...rest,
    ...!rest.system_prompt && prompt ? { system_prompt: prompt } : {}
  };
}
var AgentsResource = class {
  constructor(client) {
    this.client = client;
  }
  /**
   * Retrieve a list of all your AI Agents.
   */
  async list(params = {}) {
    const searchParams = new URLSearchParams();
    if (params.limit !== void 0) searchParams.set("limit", String(params.limit));
    if (params.offset !== void 0) searchParams.set("offset", String(params.offset));
    const query = searchParams.toString();
    return this.client.get(`/agents${query ? `?${query}` : ""}`);
  }
  /**
   * Retrieve a single AI Agent by its unique ID.
   */
  async retrieve(agentId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}`);
  }
  /**
   * Place a one-shot task call through an opted-in agent.
   */
  async placeTaskCall(agentId, body) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/task-calls`, body);
  }
  /**
   * Create a new AI Agent with a complete system prompt and voice settings.
   */
  async create(data) {
    return this.client.post("/agents", normalizeAgentPayload(data));
  }
  /**
   * Update an existing AI Agent's persona or configuration.
   */
  async update(agentId, data) {
    return this.client.put(`/agents/${encodeURIComponent(agentId)}`, normalizeAgentPayload(data));
  }
  /**
   * Delete an AI Agent permanently.
   */
  async delete(agentId) {
    return this.client.delete(`/agents/${encodeURIComponent(agentId)}`);
  }
  /** Models and voices you can pick. `disabled_models` lists the ones Rymi switched off, each with `disabled_reason`. */
  async llmOptions() {
    return this.client.get("/agents/llm-options");
  }
  /** Managed SKUs this workspace can use (what each is for, its languages and price per minute), plus ones limited to other countries. */
  async listManagedSkus() {
    return this.client.get("/managed-skus");
  }
  /** Voices a managed agent on this SKU can switch to. Set the agent's `voice` to a voice's `id`. */
  async listManagedSkuVoices(skuId, params = {}) {
    const qs = params.language ? `?language=${encodeURIComponent(params.language)}` : "";
    return this.client.get(`/managed-skus/${encodeURIComponent(skuId)}/voices${qs}`);
  }
  /** Move an existing agent onto a managed SKU. Keeps its prompt, persona, playbook and tools. */
  async applyManagedSku(agentId, data) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/apply-managed-sku`, data);
  }
  async generate(data) {
    return this.client.post("/agents/generate", data);
  }
  /**
   * List calls made with a specific agent.
   */
  async listCalls(agentId, params = {}) {
    const searchParams = new URLSearchParams();
    if (params.limit !== void 0) searchParams.set("limit", String(params.limit));
    if (params.offset !== void 0) searchParams.set("offset", String(params.offset));
    if (params.status) searchParams.set("status", params.status);
    const query = searchParams.toString();
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/calls${query ? `?${query}` : ""}`);
  }
  /**
   * Duplicate an existing agent. The clone gets " (Copy)" appended to its name.
   * Pass `workspaceId` to copy it into another workspace of the same account
   * (you need Admin or Editor there). `workspace_id` in the result is where it landed.
   */
  async clone(agentId, opts) {
    return this.client.post(
      `/agents/${encodeURIComponent(agentId)}/clone`,
      opts?.workspaceId ? { workspace_id: opts.workspaceId } : {}
    );
  }
  /**
   * Validate an agent's configuration before publishing.
   * Pass agent_id to merge with an existing persisted agent, or supply fields directly.
   */
  async validatePublish(params) {
    return this.client.post("/agents/validate-publish", params);
  }
  /**
   * Publish an agent: validate its persisted config and freeze it into the
   * published snapshot the harness/review pipeline reads as the baseline.
   * Returns `{ published: false, blockers }` (HTTP 200) when blockers remain —
   * inspect `blockers` rather than relying on a thrown error.
   */
  async publish(agentId, body = {}) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/publish`, body);
  }
  async pendingPublish(agentId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/pending-publish`);
  }
  async listVersions(agentId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/versions`);
  }
  async pointEnvironment(agentId, environment, versionId) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/environments/${encodeURIComponent(environment)}`, { version_id: versionId });
  }
  /**
   * Validate and apply a flat-diff change-set against the AgentConfig field registry.
   * Does NOT persist — callers must follow up with update().
   */
  async applyChanges(params) {
    return this.client.post("/agents/apply-changes", params);
  }
  /**
   * Use AI with Google Search grounding to generate a company description from a website URL.
   */
  async enrichCompany(params) {
    return this.client.post("/agents/enrich-company", params);
  }
  /**
   * Preview the resolved per-language model stack (STT/LLM/TTS), blockers,
   * warnings, and model diffs for a set of supported languages — without
   * persisting anything.
   */
  async previewStack(params) {
    return this.client.post("/agents/stack-preview", params);
  }
  /**
   * List the knowledge sources (RAG context) attached to an agent.
   */
  async listKnowledgeSources(agentId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/knowledge-sources`);
  }
  /**
   * Add a knowledge source to an agent from raw text or a URL.
   */
  async addKnowledgeSource(agentId, data) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/knowledge-sources`, data);
  }
  /**
   * Every knowledge source in the workspace, with the agents using each one.
   */
  async listWorkspaceKnowledgeSources() {
    return this.client.get("/knowledge-sources");
  }
  /**
   * Use a source the workspace already has in this agent too.
   */
  async linkKnowledgeSource(agentId, sourceId) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/knowledge-sources/${encodeURIComponent(sourceId)}/link`, {});
  }
  /**
   * Stop using a source in this agent. The source stays in the workspace.
   */
  async unlinkKnowledgeSource(agentId, sourceId) {
    return this.client.delete(`/agents/${encodeURIComponent(agentId)}/knowledge-sources/${encodeURIComponent(sourceId)}/link`);
  }
  /**
   * Replace a source's text or link. Every agent using it gets the new content at once, live calls included.
   */
  async replaceKnowledgeSource(sourceId, data) {
    return this.client.put(`/knowledge-sources/${encodeURIComponent(sourceId)}`, data);
  }
  /**
   * Delete a source for every agent in the workspace.
   */
  async deleteWorkspaceKnowledgeSource(sourceId) {
    return this.client.delete(`/knowledge-sources/${encodeURIComponent(sourceId)}`);
  }
  /**
   * Remove a knowledge source from an agent. It is deleted when no other agent uses it.
   */
  async deleteKnowledgeSource(agentId, sourceId) {
    return this.client.delete(`/agents/${encodeURIComponent(agentId)}/knowledge-sources/${encodeURIComponent(sourceId)}`);
  }
  /**
   * Get the agent's public share link, or `link: null` if none exists.
   * `link_feature: false` means share links are disabled on this deployment.
   */
  async getShareLink(agentId) {
    const res = await this.client.get(`/agents/${encodeURIComponent(agentId)}/testers`);
    return { link_feature: res.link_feature, link: res.link };
  }
  /**
   * Create the agent's public share link, or update its settings if one exists.
   */
  async setShareLink(agentId, settings = {}) {
    return this.client.put(`/agents/${encodeURIComponent(agentId)}/share-link`, settings);
  }
  /**
   * Issue a new URL for the share link. The old URL stops working immediately.
   */
  async regenerateShareLink(agentId) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/share-link/regenerate`, {});
  }
  /**
   * List the recorded configuration changes for an agent (most recent first).
   * Optionally pass an ISO timestamp to only return changes since then.
   */
  async listChanges(agentId, params = {}) {
    const query = params.since ? `?since=${encodeURIComponent(params.since)}` : "";
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/changes${query}`);
  }
  /**
   * Undo a single recorded configuration change, reverting that field to its
   * previous value. Returns the resulting agent snapshot.
   */
  async undoChange(agentId, changeId) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/changes/${encodeURIComponent(changeId)}/undo`, {});
  }
  /**
   * Test the saved agent: Rymi chats with it as a few callers and returns a pass/fail list.
   * Starts a run, waits for it (about a minute) and returns it. Costs credits: see `listTests().price_credits`.
   * If it is still running after `timeoutMs` (default 5 minutes) the run comes back with status "running";
   * read it later with `getTestRun`.
   */
  async test(agentId, params = {}) {
    const { run_id } = await this.startTest(agentId, params);
    const deadline = Date.now() + (params.timeoutMs ?? 3e5);
    for (; ; ) {
      const run = await this.getTestRun(agentId, run_id);
      if (run.status !== "running" || Date.now() >= deadline) return run;
      await new Promise((resolve) => setTimeout(resolve, 2e3));
    }
  }
  /** Start a test run without waiting for it. `newTests` rewrites Rymi's own tests first. */
  async startTest(agentId, params = {}) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/test`, params.newTests ? { new_tests: true } : {});
  }
  /** Read a test run: running, completed or failed, with the pass/fail list. */
  async getTestRun(agentId, runId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/test/${encodeURIComponent(runId)}`);
  }
  /** The agent's tests, what a run costs, and the last run. */
  async listTests(agentId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/tests`);
  }
  /** Turn a call into a test. `expected` is one line on what should have happened. */
  async addTestFromCall(agentId, params) {
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/tests`, { call_id: params.callId, expected: params.expected });
  }
  /** Remove a test. */
  async deleteTest(agentId, testId) {
    return this.client.delete(`/agents/${encodeURIComponent(agentId)}/tests/${encodeURIComponent(testId)}`);
  }
  /**
   * Run the evaluation suite for an agent. mode="synthetic" (default) uses
   * the offline scorer; mode="live" runs the model-driven runner.
   */
  async runEvals(agentId, params = {}) {
    const query = new URLSearchParams();
    if (params.mode) query.set("mode", params.mode);
    if (params.judge) query.set("judge", "1");
    const qs = query.toString();
    return this.client.post(`/agents/${encodeURIComponent(agentId)}/evals/run${qs ? `?${qs}` : ""}`, {});
  }
  /**
   * Run the eval SUITE across many agents at once (agents × seeded scenarios),
   * bounded by the optional concurrency cap. One eval run is persisted per
   * agent; the aggregate EvalSuiteReport is returned. Pass `judge: true` to
   * supplement the heuristics with the opt-in LLM judge (needs a Gemini key).
   */
  async runEvalSuite(params) {
    return this.client.post("/agents/evals/suite", params);
  }
  /**
   * List previous evaluation runs for an agent.
   */
  async listEvalRuns(agentId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/evals/runs`);
  }
  /**
   * Retrieve a single evaluation run, including per-scenario scores.
   */
  async getEvalRun(agentId, runId) {
    return this.client.get(`/agents/${encodeURIComponent(agentId)}/evals/runs/${encodeURIComponent(runId)}`);
  }
};

// src/resources/calls.ts
function buildQuery(params) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== void 0 && value !== null) {
      searchParams.set(key, String(value));
    }
  }
  const query = searchParams.toString();
  return query ? `?${query}` : "";
}
var CallsResource = class {
  constructor(client) {
    this.client = client;
  }
  /**
   * Retrieve a list of all previous and active calls.
   */
  async list(params = {}) {
    return this.client.get(`/calls${buildQuery(params)}`);
  }
  /**
   * Retrieve calls currently in progress.
   */
  async active(params = {}) {
    return this.client.get(`/calls/active${buildQuery(params)}`);
  }
  /**
   * Retrieve details, transcripts, and analysis of a single call by its unique ID.
   */
  async retrieve(callId) {
    return this.client.get(`/calls/${encodeURIComponent(callId)}`);
  }
  /**
   * Dispatch an outbound phone call securely using your configured carrier.
   */
  async create(data) {
    return this.client.post("/calls", data);
  }
  /**
   * Group call fanout: dial up to 500 PSTN participants into a single call room.
   * Every recipient joins the same call. For independent per-recipient attempts,
   * retries, and reports, use `campaigns` instead.
   */
  async fanout(data) {
    return this.client.post("/calls/fanout", data);
  }
  /**
   * Compatibility alias for {@link fanout}. Creates one call room with multiple
   * PSTN participants. Queue up to 500 outbound PSTN recipients in one request.
   */
  async batch(data) {
    return this.client.post("/calls/batch", data);
  }
  async summary(callId) {
    return this.client.get(`/calls/${encodeURIComponent(callId)}/summary`);
  }
  async transcript(callId) {
    return this.client.get(`/calls/${encodeURIComponent(callId)}/transcript`);
  }
  async recording(callId) {
    return this.client.get(`/calls/${encodeURIComponent(callId)}/recording`);
  }
  async reprocess(callId) {
    return this.client.post(`/calls/${encodeURIComponent(callId)}/reprocess`);
  }
  /** Force-end an active call. Irreversible: closes the LiveKit room and hangs up the phone. The call turns `completed`, with its duration and cost, a few seconds later. */
  async end(callId) {
    return this.client.post(`/calls/${encodeURIComponent(callId)}/end`);
  }
  /** Add one or more participants to a live call. */
  async addParticipants(callId, data) {
    return this.client.post(`/calls/${encodeURIComponent(callId)}/participants`, data);
  }
  async queueStats() {
    return this.client.get("/calls/queue/stats");
  }
};

// src/resources/dnc.ts
function buildQuery2(params) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== void 0 && v !== null) sp.set(k, String(v));
  }
  const q = sp.toString();
  return q ? `?${q}` : "";
}
var DncResource = class {
  constructor(client) {
    this.client = client;
  }
  /** List all DNC entries for the tenant. */
  async list(params = {}) {
    return this.client.get(`/dnc${buildQuery2(params)}`);
  }
  /** Add a single number to the Do-Not-Call registry. */
  async add(data) {
    return this.client.post("/dnc", data);
  }
  /** Add up to 1000 numbers in one request. Invalid numbers are skipped and returned in `invalid`. */
  async addBatch(data) {
    return this.client.post("/dnc/batch", data);
  }
  /** Check up to 500 numbers without adding them. Read-only. */
  async check(data) {
    return this.client.post("/dnc/check", data);
  }
  /** Remove a number from the registry (re-enables outbound to it). */
  async remove(phone) {
    return this.client.delete(`/dnc/${encodeURIComponent(phone)}`);
  }
};

// src/resources/numbers.ts
var NumbersResource = class {
  constructor(client) {
    this.client = client;
  }
  /**
   * Retrieve a list of all phone numbers assigned to your Rymi account.
   */
  async list(params = {}) {
    const searchParams = new URLSearchParams();
    if (params.limit !== void 0) searchParams.set("limit", String(params.limit));
    if (params.offset !== void 0) searchParams.set("offset", String(params.offset));
    const query = searchParams.toString();
    return this.client.get(`/numbers${query ? `?${query}` : ""}`);
  }
  async register(number, params = {}) {
    return this.client.post("/numbers", { number, ...params });
  }
  async attach(number, agentId) {
    return this.client.post(`/numbers/${encodeURIComponent(number)}/attach`, { agent_id: agentId });
  }
  /** Clear the agent association without deregistering the number. */
  async detach(number) {
    return this.client.post(`/numbers/${encodeURIComponent(number)}/detach`);
  }
  /** Re-run carrier inbound-webhook auto-provisioning for a number. */
  async provisionWebhook(number) {
    return this.client.post(`/numbers/${encodeURIComponent(number)}/webhook`);
  }
  async remove(number) {
    return this.client.delete(`/numbers/${encodeURIComponent(number)}`);
  }
};

// src/resources/webhooks.ts
var crypto = __toESM(require("crypto"));
function buildQuery3(params) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== void 0 && v !== null) sp.set(k, String(v));
  }
  const q = sp.toString();
  return q ? `?${q}` : "";
}
var WebhooksResource = class {
  constructor(client) {
    this.client = client;
  }
  /** List registered webhook endpoints. The signing secret is never returned. */
  async list(params = {}) {
    return this.client.get(`/webhooks${buildQuery3(params)}`);
  }
  /** Register a webhook. `url` must be public https. `secret` must be 16–256 chars. */
  async create(data) {
    return this.client.post("/webhooks", data);
  }
  /** Update a webhook. Only provided fields change. Pass `secret` to rotate it. */
  async update(id, data) {
    return this.client.patch(`/webhooks/${encodeURIComponent(id)}`, data);
  }
  /** Delete a webhook endpoint. */
  async delete(id) {
    return this.client.delete(`/webhooks/${encodeURIComponent(id)}`);
  }
  /**
   * Verifies that a webhook received by your backend was genuinely dispatched by Rymi.
   * 
   * Rymi endpoints secure webhooks by computing an HMAC-SHA256 signature
   * of the raw JSON body concatenated with the timestamp, using your Webhook Secret.
   * 
   * @param payload The raw stringified JSON body of the webhook hook request.
   * @param signatureHeader The value of the `X-Rymi-Signature` header from the request.
   * @param timestampHeader The value of the `X-Rymi-Timestamp` header from the request.
   * @param webhookSecret Your project's unique Webhook Signing Secret (starts with `whsec_`)
   * @param toleranceMillis Allowed time difference in milliseconds to prevent replay attacks (default 5 mins)
   * 
   * @throws {Error} if the signature is invalid or if the timestamp exceeds the tolerance.
   */
  verifySignature(payload, signatureHeader, timestampHeader, webhookSecret, toleranceMillis = 3e5) {
    const timestamp = parseInt(timestampHeader, 10);
    if (isNaN(timestamp)) {
      throw new Error("Invalid Rymi-Timestamp header");
    }
    const now = Date.now();
    if (now - timestamp > toleranceMillis) {
      throw new Error("Webhook timestamp is too old. Possible replay attack.");
    }
    const signaturePayload = `${timestamp}.${payload}`;
    const expectedSignature = crypto.createHmac("sha256", webhookSecret).update(signaturePayload, "utf8").digest("hex");
    try {
      const isValid = crypto.timingSafeEqual(
        Buffer.from(signatureHeader),
        Buffer.from(expectedSignature)
      );
      if (!isValid) {
        throw new Error("Invalid Webhook Signature. The secret might be incorrect.");
      }
      return true;
    } catch (err) {
      throw new Error("Invalid Webhook Signature. The secret might be incorrect.");
    }
  }
};

// src/resources/keys.ts
var KeysResource = class {
  constructor(client) {
    this.client = client;
  }
  /** Create a secret key. The raw `key` is returned only by this call. */
  async create(data) {
    return this.client.post("/auth/api-keys", data);
  }
  /** Kind, scopes, and legacy flag for the key authenticating this client. */
  async self() {
    return this.client.get("/keys/self");
  }
  async listPublishable() {
    return this.client.get("/keys/publishable");
  }
  async createPublishable(data) {
    return this.client.post("/keys/publishable", data);
  }
  /** Change the websites a publishable key works on. */
  async updatePublishable(id, data) {
    return this.client.patch(`/keys/publishable/${id}`, data);
  }
  async revokePublishable(id) {
    return this.client.delete(`/keys/publishable/${id}`);
  }
};

// src/resources/telephony.ts
var TelephonyResource = class {
  constructor(client) {
    this.client = client;
  }
  async connect(data) {
    return this.client.post("/telephony/connect", data);
  }
  async disconnect() {
    return this.client.post("/telephony/disconnect");
  }
  async status() {
    return this.client.get("/telephony/status");
  }
  async numbers() {
    return this.client.get("/telephony/numbers");
  }
  async line() {
    return this.client.get("/telephony/line");
  }
  async requestLine(params) {
    return this.client.post("/telephony/line/request", params);
  }
  async acceptLineTerms() {
    return this.client.post("/telephony/line/accept-terms", {});
  }
  async submitLineKyc(params) {
    return this.client.post("/telephony/line/kyc", params);
  }
  /**
   * Buy the line's number, attach it to a published agent and charge the first
   * month from credits. India lines with KYC still in review answer
   * `{ waiting_for_kyc: true }` and activate once verification is approved.
   */
  async activateLine(params) {
    return this.client.post("/telephony/line/activate", params);
  }
  /**
   * Release the line's number back to the carrier and stop its monthly rental.
   * Final: the same number can't be recovered. A line still setting up is cancelled.
   */
  async releaseLine() {
    return this.client.post("/telephony/line/release", {});
  }
};

// src/resources/billing.ts
var BillingResource = class {
  constructor(client) {
    this.client = client;
  }
  /**
   * Lane-aware usage summary: remaining voice-runtime minutes, Studio AI unit
   * usage, and post-call intelligence usage. Voice balance is reported in
   * MINUTES (the customer-facing unit), not dollars.
   */
  async usageSummary() {
    return this.client.get("/billing/usage-summary");
  }
  /** Estimate the cost of a call for a custom model stack and duration. */
  async estimate(data = {}) {
    return this.client.post("/billing/estimate", data);
  }
  /** Configure auto-recharge. Server rejects (400) if enabled && pack_usd <= threshold_usd. */
  async setAutoRecharge(data) {
    return this.client.put("/billing/auto-recharge", data);
  }
  /** Configure spend-alert preferences. */
  async setAlerts(data) {
    return this.client.put("/billing/alerts", data);
  }
  /** Set the billing country. Locked after the first paid invoice (409 billing_country_locked). */
  async setCountry(billingCountry) {
    return this.client.put("/billing/country", { billing_country: billingCountry });
  }
  /** List available monthly plans (Solo, Team, Scale). Returns 404 when RYMI_PLANS is off. */
  async listPlans() {
    return this.client.get("/billing/plans");
  }
  /** Get the account's current plan and credit state. */
  async getPlan() {
    return this.client.get("/billing/plan");
  }
  /** Turn off auto-renewal on the current monthly plan so it expires to Pay As You Go. */
  async cancelPlan() {
    return this.client.post("/billing/plan/cancel", {});
  }
  /** Schedule a downgrade to a cheaper plan (free, solo, or team) at the next renewal. */
  async downgradePlan(data) {
    return this.client.post("/billing/plan/downgrade", data);
  }
};

// src/resources/templates.ts
var TemplatesResource = class {
  constructor(client) {
    this.client = client;
  }
  /**
   * List published agent templates available to the current tenant. Use a
   * template's `defaults` as the starting config for create_agent.
   */
  async list() {
    return this.client.get("/agent-templates");
  }
};

// src/resources/campaigns.ts
function buildQuery4(params) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== void 0 && v !== null) sp.set(k, String(v));
  }
  const q = sp.toString();
  return q ? `?${q}` : "";
}
var CampaignMembersResource = class {
  constructor(client) {
    this.client = client;
  }
  /** List a campaign's members, paginated. */
  async list(campaignId, params = {}) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/members${buildQuery4(params)}`);
  }
  /** Attach existing contacts to a campaign as members. */
  async add(campaignId, data) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/members`, data);
  }
  /** Import inline contact rows (JSON or CSV): creates/merges contacts and attaches members in one call. */
  async import(campaignId, data) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/members/import`, data);
  }
  /** Update a campaign member (status, variables, next attempt time). */
  async update(campaignId, memberId, data) {
    return this.client.patch(`/campaigns/${encodeURIComponent(campaignId)}/members/${encodeURIComponent(memberId)}`, data);
  }
  /** Remove a member from a campaign. */
  async remove(campaignId, memberId) {
    return this.client.delete(`/campaigns/${encodeURIComponent(campaignId)}/members/${encodeURIComponent(memberId)}`);
  }
};
var CampaignRoutesResource = class {
  constructor(client) {
    this.client = client;
  }
  /** List a campaign's inbound routing rules. */
  async list(campaignId, params = {}) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/routes${buildQuery4(params)}`);
  }
  /** Bind an owned phone number to this campaign for inbound routing. Only one active route per number is allowed. */
  async create(campaignId, data) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/routes`, data);
  }
  /** Update an inbound route's schedule or active flag. */
  async update(campaignId, routeId, data) {
    return this.client.patch(`/campaigns/${encodeURIComponent(campaignId)}/routes/${encodeURIComponent(routeId)}`, data);
  }
  /** Delete an inbound route. */
  async delete(campaignId, routeId) {
    return this.client.delete(`/campaigns/${encodeURIComponent(campaignId)}/routes/${encodeURIComponent(routeId)}`);
  }
};
var CampaignIntakeResource = class {
  constructor(client) {
    this.client = client;
  }
  /** Get the campaign's lead-intake settings, or `intake: null` if it has none. */
  async get(campaignId) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/intake`);
  }
  /** Create the lead-intake URL (returned once as `url`), or update its settings (`url: null`). */
  async set(campaignId, settings = {}) {
    return this.client.put(`/campaigns/${encodeURIComponent(campaignId)}/intake`, settings);
  }
  /** Issue a new URL. The old one stops accepting leads immediately. */
  async rotate(campaignId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/intake/rotate`, {});
  }
  /** Remove the lead-intake URL. */
  async disable(campaignId) {
    return this.client.delete(`/campaigns/${encodeURIComponent(campaignId)}/intake`);
  }
};
var CampaignsResource = class {
  constructor(client) {
    this.client = client;
    this.members = new CampaignMembersResource(client);
    this.routes = new CampaignRoutesResource(client);
    this.intake = new CampaignIntakeResource(client);
  }
  members;
  routes;
  intake;
  /** List campaigns for the authenticated tenant, paginated. */
  async list(params = {}) {
    return this.client.get(`/campaigns${buildQuery4(params)}`);
  }
  /** Create a new campaign in draft status against a published agent. */
  async create(data) {
    return this.client.post("/campaigns", data);
  }
  /** Retrieve a single campaign by id. */
  async get(campaignId) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}`);
  }
  /** Update campaign policy/goal fields. Status and lifecycle fields are not writable here. */
  async update(campaignId, data) {
    return this.client.patch(`/campaigns/${encodeURIComponent(campaignId)}`, data);
  }
  /**
   * Launch a campaign: validates launch blockers, then stamps
   * `launched_at` + `agent_snapshot_id`, flips members to `ready`, and
   * transitions status to `running`.
   */
  async launch(campaignId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/launch`);
  }
  /** Evaluate launch blockers without launching (dry run). Safe from any status. */
  async launchBlockers(campaignId) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/launch-blockers`);
  }
  /** Pause a running campaign. In-flight calls finish naturally. */
  async pause(campaignId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/pause`);
  }
  /** Resume a paused campaign. */
  async resume(campaignId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/resume`);
  }
  /** Archive a campaign. Terminal — the scheduler never selects work for it again. */
  async archive(campaignId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/archive`);
  }
  /** Read the campaign report: `stat_*` summary counters + outcome/sentiment/hourly/snapshot distributions. */
  async report(campaignId) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/report`);
  }
  /** List a campaign's dial attempts, paginated. */
  async attempts(campaignId, params = {}) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/attempts${buildQuery4(params)}`);
  }
  /** List one result row per campaign member with their latest call outcome, summary, and captured answers. */
  async results(campaignId, params = {}) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/results${buildQuery4(params)}`);
  }
  /** List a campaign's sweep-claim batches, paginated. */
  async batches(campaignId, params = {}) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/batches${buildQuery4(params)}`);
  }
  /** List a campaign's follow-up jobs, paginated. */
  async followups(campaignId, params = {}) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/followups${buildQuery4(params)}`);
  }
  /** Run the improve engine: detectors gate an LLM proposal writer, persisting new `campaign_suggestions`. */
  async improve(campaignId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/improve`);
  }
  /** List a campaign's improvement suggestions, paginated. */
  async suggestions(campaignId, params = {}) {
    return this.client.get(`/campaigns/${encodeURIComponent(campaignId)}/suggestions${buildQuery4(params)}`);
  }
  /** Accept a suggestion: agent-editing suggestions create an agent-changes draft; campaign-policy suggestions patch the campaign. */
  async acceptSuggestion(campaignId, suggestionId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/suggestions/${encodeURIComponent(suggestionId)}/accept`);
  }
  /** Dismiss a suggestion without applying it. */
  async dismissSuggestion(campaignId, suggestionId) {
    return this.client.post(`/campaigns/${encodeURIComponent(campaignId)}/suggestions/${encodeURIComponent(suggestionId)}/dismiss`);
  }
};

// src/resources/contacts.ts
function buildQuery5(params) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== void 0 && v !== null) sp.set(k, String(v));
  }
  const q = sp.toString();
  return q ? `?${q}` : "";
}
var ContactsResource = class {
  constructor(client) {
    this.client = client;
  }
  /** List tenant-level contacts, paginated. */
  async list(params = {}) {
    return this.client.get(`/contacts${buildQuery5(params)}`);
  }
  /**
   * Create a tenant-level contact. If a contact with the same
   * (tenant, phone) already exists, the existing row is returned instead
   * of creating a duplicate — check `deduped` in the response.
   */
  async create(data) {
    return this.client.post("/contacts", data);
  }
  /** Retrieve a single tenant-scoped contact by id. */
  async get(contactId) {
    return this.client.get(`/contacts/${encodeURIComponent(contactId)}`);
  }
  /** Update an existing tenant-scoped contact. Only provided fields change. */
  async update(contactId, data) {
    return this.client.patch(`/contacts/${encodeURIComponent(contactId)}`, data);
  }
  /** Delete a tenant-scoped contact. */
  async delete(contactId) {
    return this.client.delete(`/contacts/${encodeURIComponent(contactId)}`);
  }
  /**
   * Bulk import contacts from JSON rows or CSV text. Each row's phone is
   * normalized to E.164 and upserted on (tenant_id, phone); rows with
   * unparseable phones are skipped and reported in `invalid`.
   */
  async import(data) {
    return this.client.post("/contacts/import", data);
  }
  /** Record a consent grant or revoke for one channel, with evidence. Also
   *  appends an immutable row to the consent_events proof log. */
  async setConsent(contactId, data) {
    return this.client.patch(`/contacts/${encodeURIComponent(contactId)}/consent`, data);
  }
  /** Record voice consent by phone number with required evidence and audit log. */
  async recordConsent(data) {
    return this.client.post("/contacts/consent", data);
  }
};

// src/resources/compliance.ts
var ComplianceResource = class {
  constructor(client) {
    this.client = client;
  }
  /** Record a compliance attestation (append-only). Campaign launch blockers
   *  in `attested` mode read the most recent one of the matching `kind`. */
  async attest(data) {
    return this.client.post("/compliance/attestations", data);
  }
  /** List the tenant's 50 most recent compliance attestations, newest first. */
  async listAttestations() {
    return this.client.get("/compliance/attestations");
  }
  /** The workspace's compliance settings, with every country preset. */
  async getSettings() {
    return this.client.get("/compliance/settings");
  }
  /** Choosing operating_country fills every setting you haven't edited from its preset. */
  async updateSettings(data) {
    return this.client.put("/compliance/settings", data);
  }
  /** What choosing a country would change, before saving. */
  async previewSettings(country) {
    return this.client.get(`/compliance/settings/preview?country=${encodeURIComponent(country)}`);
  }
};

// src/resources/bugReports.ts
function buildQuery6(params) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== void 0 && value !== null) searchParams.set(key, String(value));
  }
  const query = searchParams.toString();
  return query ? `?${query}` : "";
}
var BugReportsResource = class {
  constructor(client) {
    this.client = client;
  }
  /** Report a bug. It is queued as `pending_review` for Rymi to look at. */
  async create(params) {
    return this.client.post("/bug-reports", params);
  }
  /** List this workspace's bug reports, newest first. */
  async list(params = {}) {
    return this.client.get(`/bug-reports${buildQuery6(params)}`);
  }
  /** One bug report, with its review status. */
  async retrieve(bugReportId) {
    return this.client.get(`/bug-reports/${encodeURIComponent(bugReportId)}`);
  }
};

// src/resources/toolSecrets.ts
var ToolSecretsResource = class {
  constructor(client) {
    this.client = client;
  }
  async list() {
    return this.client.get("/tool-secrets");
  }
  /** Create or replace. `name` is UPPER_SNAKE_CASE; `host` is a public hostname. */
  async set(name, data) {
    return this.client.put(`/tool-secrets/${encodeURIComponent(name)}`, data);
  }
  async delete(name) {
    return this.client.delete(`/tool-secrets/${encodeURIComponent(name)}`);
  }
};

// src/resources/workspaces.ts
var WorkspacesResource = class {
  constructor(client) {
    this.client = client;
  }
  async list() {
    return this.client.get("/workspaces");
  }
  async create(data) {
    return this.client.post("/workspaces", data);
  }
  async update(id, data) {
    return this.client.patch(`/workspaces/${encodeURIComponent(id)}`, data);
  }
  /** Calls, minutes and credits for one month (default: this month, UTC). */
  /** Deletes an empty workspace (no agents, numbers, calls, campaigns or client workspaces). Owner only; never your first workspace. */
  async delete(id) {
    return this.client.delete(`/workspaces/${encodeURIComponent(id)}`);
  }
  async usage(id, params = {}) {
    const query = params.month ? `?month=${encodeURIComponent(params.month)}` : "";
    return this.client.get(`/workspaces/${encodeURIComponent(id)}/usage${query}`);
  }
  async listMembers(id) {
    return this.client.get(`/workspaces/${encodeURIComponent(id)}/members`);
  }
  /** Someone without a Rymi account gets an invite email. Role is admin, editor, client, or viewer. */
  async addMember(id, data) {
    return this.client.post(`/workspaces/${encodeURIComponent(id)}/members`, data);
  }
  async removeMember(id, userId) {
    return this.client.delete(`/workspaces/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}`);
  }
};

// src/resources/accounts.ts
var AccountMembersResource = class {
  constructor(client) {
    this.client = client;
  }
  async list(id) {
    return this.client.get(`/accounts/${encodeURIComponent(id)}/members`);
  }
  async add(id, data) {
    return this.client.post(`/accounts/${encodeURIComponent(id)}/members`, data);
  }
  /** The answer carries no email. */
  async update(id, userId, data) {
    return this.client.patch(`/accounts/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}`, data);
  }
  async remove(id, userId) {
    return this.client.delete(`/accounts/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}`);
  }
};
var AccountsResource = class {
  constructor(client) {
    this.client = client;
    this.members = new AccountMembersResource(client);
  }
  members;
  async list() {
    return this.client.get("/accounts");
  }
  async get(id) {
    return this.client.get(`/accounts/${encodeURIComponent(id)}`);
  }
  async update(id, data) {
    return this.client.patch(`/accounts/${encodeURIComponent(id)}`, data);
  }
  async workspaces(id) {
    return this.client.get(`/accounts/${encodeURIComponent(id)}/workspaces`);
  }
};

// src/resources/phoneConfirmation.ts
var PhoneConfirmationResource = class {
  constructor(client) {
    this.client = client;
  }
  /** Open a WhatsApp confirmation for `phone`, or report that it is already confirmed. */
  async start(data) {
    return this.client.post("/phone-confirmation/start", data);
  }
  /** Send a code to `phone` on WhatsApp. Secret keys only. The code is never returned. */
  async requestCode(data) {
    return this.client.post("/phone-confirmation/request-code", data);
  }
  /** Whether this account has confirmed `phone` for shared test lines, and any code still waiting. */
  async status(phone) {
    return this.client.get(`/phone-confirmation/status?phone=${encodeURIComponent(phone)}`);
  }
};

// src/index.ts
__reExport(index_exports, require("@rymi/sdk-types"), module.exports);
var Rymi = class _Rymi {
  client;
  options;
  agents;
  calls;
  dnc;
  numbers;
  webhooks;
  keys;
  telephony;
  billing;
  templates;
  campaigns;
  contacts;
  compliance;
  bugReports;
  toolSecrets;
  workspaces;
  accounts;
  phoneConfirmation;
  constructor(options) {
    this.options = options;
    this.client = new RymiClient(options);
    this.agents = new AgentsResource(this.client);
    this.calls = new CallsResource(this.client);
    this.dnc = new DncResource(this.client);
    this.numbers = new NumbersResource(this.client);
    this.webhooks = new WebhooksResource(this.client);
    this.keys = new KeysResource(this.client);
    this.telephony = new TelephonyResource(this.client);
    this.billing = new BillingResource(this.client);
    this.templates = new TemplatesResource(this.client);
    this.campaigns = new CampaignsResource(this.client);
    this.contacts = new ContactsResource(this.client);
    this.compliance = new ComplianceResource(this.client);
    this.bugReports = new BugReportsResource(this.client);
    this.toolSecrets = new ToolSecretsResource(this.client);
    this.workspaces = new WorkspacesResource(this.client);
    this.accounts = new AccountsResource(this.client);
    this.phoneConfirmation = new PhoneConfirmationResource(this.client);
  }
  /** The same client acting in another workspace: `rymi.withWorkspace(id).calls.create(…)`. */
  withWorkspace(workspace) {
    return new _Rymi({ ...this.options, workspace });
  }
};
var index_default = Rymi;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AccountsResource,
  AgentsResource,
  BillingResource,
  BugReportsResource,
  CallsResource,
  CampaignsResource,
  ComplianceResource,
  ContactsResource,
  DncResource,
  KeysResource,
  NumbersResource,
  PhoneConfirmationResource,
  Rymi,
  RymiClient,
  RymiError,
  TelephonyResource,
  TemplatesResource,
  ToolSecretsResource,
  WebhooksResource,
  WorkspacesResource,
  apiErrorBody,
  ...require("@rymi/sdk-types")
});
//# sourceMappingURL=index.js.map