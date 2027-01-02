import { RymiClient } from '../client';
import { Agent, AgentToolBinding } from '@rymi/sdk-types';

export interface CreateAgentParams {
    name: string;
    /** "custom" (you pick the stack) or "managed" (a Rymi Managed SKU with a fixed stack and price). Default custom. */
    agent_kind?: 'custom' | 'managed';
    /** Required when agent_kind is "managed": an id from listManagedSkus(). Must be null for custom agents. */
    managed_sku_id?: string | null;
    /** @deprecated Use system_prompt. This alias is mapped before the request is sent. */
    prompt?: string;
    /** The agent's whole prompt. A new agent with a prompt runs on it word for word (raw); fields it doesn't cover are added at the end. */
    system_prompt?: string;
    voice?: string;
    persona?: any;
    playbook?: any;
    advanced?: any;
    features?: any;
    post_call?: any;
    llm_provider?: 'gemini' | 'openai' | 'anthropic' | 'sarvam' | 'groq' | 'xai' | 'ultravox' | 'meta';
    llm_model?: string;
    llm_fallback_provider?: string | null;
    llm_fallback_model?: string | null;
    stt_provider?: string;
    stt_model?: string;
    stt_fallback_provider?: string | null;
    stt_fallback_model?: string | null;
    tts_provider?: string;
    tts_model?: string;
    tts_fallback_provider?: string | null;
    tts_fallback_model?: string | null;
    /** Self-hosted endpoint URLs (https:// or wss://). Enterprise only. */
    custom_llm_url?: string | null;
    custom_voice_url?: string | null;
    custom_voice_mode?: 'rymi' | 'openai-compat';
    custom_transcriber_url?: string | null;
    language?: string | null;
    /** All BCP-47 languages the agent should handle, e.g. ["hi-IN","en-US"] for a bilingual agent. */
    supported_languages?: string[];
    provider_config?: any;
    tools?: AgentToolBinding[];
}

export interface UpdateAgentParams {
    name?: string;
    /** @deprecated Use system_prompt. This alias is mapped before the request is sent. */
    prompt?: string;
    /** Replaces a raw agent's prompt. On a builder agent it is added after the generated prompt, unless you also send `advanced: { prompt_mode: 'raw' }`. */
    system_prompt?: string;
    voice?: string;
    persona?: any;
    playbook?: any;
    advanced?: any;
    features?: any;
    post_call?: any;
    llm_provider?: 'gemini' | 'openai' | 'anthropic' | 'sarvam' | 'groq' | 'xai' | 'ultravox' | 'meta';
    llm_model?: string;
    llm_fallback_provider?: string | null;
    llm_fallback_model?: string | null;
    stt_provider?: string;
    stt_model?: string;
    stt_fallback_provider?: string | null;
    stt_fallback_model?: string | null;
    tts_provider?: string;
    tts_model?: string;
    tts_fallback_provider?: string | null;
    tts_fallback_model?: string | null;
    /** Self-hosted endpoint URLs (https:// or wss://). Enterprise only. */
    custom_llm_url?: string | null;
    custom_voice_url?: string | null;
    custom_voice_mode?: 'rymi' | 'openai-compat';
    custom_transcriber_url?: string | null;
    language?: string | null;
    /** All BCP-47 languages the agent should handle, e.g. ["hi-IN","en-US"] for a bilingual agent. */
    supported_languages?: string[];
    chat_summary?: string | null;
    provider_config?: any;
    /** Replaces the whole bindings array — build it from a fresh retrieve(). */
    tools?: AgentToolBinding[];
}

export interface AgentListResponse {
    agents: Agent[];
    total: number;
    offset: number;
    limit: number;
}

export interface AgentCallListResponse {
    calls: any[];
    total: number;
    offset: number;
    limit: number;
    agent_id: string;
}

export interface ValidatePublishParams {
    agent_id?: string;
    name?: string;
    voice?: string;
    persona?: any;
    playbook?: any;
    advanced?: any;
    features?: any;
    post_call?: any;
    [key: string]: any;
}

export interface PublishValidationIssue {
    severity?: string;
    section?: string;
    title?: string;
    detail?: string;
    [key: string]: any;
}

export interface PublishAgentResponse {
    published: boolean;
    agent_id?: string;
    /** Present when published — the frozen snapshot id and timestamp. */
    snapshot_id?: string | null;
    published_at?: string | null;
    version_id?: string | null;
    version?: number | null;
    environment?: 'production' | 'staging';
    /** Present when published: false because of unresolved blockers. */
    reason?: string;
    blockers?: PublishValidationIssue[];
    warnings?: PublishValidationIssue[];
    error?: string;
    details?: string;
}

export interface ChangeEntry {
    key: string;
    value: any;
}

export interface ApplyChangesParams {
    currentConfig: Record<string, any>;
    changes: ChangeEntry[];
    mode: 'create' | 'edit';
    lenient?: boolean;
}

export interface ApplyChangesResponse {
    valid: true;
    config: Record<string, any>;
    applied: ChangeEntry[];
}

export interface EnrichCompanyParams {
    companyName: string;
    websiteUrl: string;
}

export interface EnrichCompanyResponse {
    enriched: boolean;
    companyDescription?: string;
    knowledgeBase?: any[];
    error?: string;
}

export interface PreviewStackParams {
    language?: string | null;
    /** Required, non-empty list of BCP-47 languages to resolve a stack for. */
    supported_languages: string[];
    current_provider_config?: Record<string, any> | null;
}

export interface AgentKnowledgeSource {
    id: string;
    kind?: 'text' | 'url';
    title?: string;
    source_uri?: string | null;
    bytes?: number;
    created_at?: string;
    /** Agents of the workspace that use this source. */
    used_by?: { id: string; name: string }[];
    [key: string]: any;
}

export type ReplaceKnowledgeSourceParams =
    | { kind: 'text'; title?: string; text: string }
    | { kind: 'url'; title?: string; url: string };

export type AddKnowledgeSourceParams =
    | { kind: 'text'; title: string; text: string }
    | { kind: 'url'; title: string; url: string };

/** A public share link: anyone with the URL can talk to the agent, billed to your workspace. */
export interface AgentShareLink {
    id: string;
    url: string;
    enabled: boolean;
    minutes_limit: number;
    minutes_used: number;
    minutes_reserved: number;
    minutes_remaining: number;
    live_calls: number;
    max_call_seconds: number;
    max_concurrent: number;
    calls_per_ip_hour: number;
    minutes_requested_at: string | null;
}

/** All optional; omitted fields keep their current value (or the default on create). */
export interface AgentShareLinkSettings {
    enabled?: boolean;
    /** Total talk-time pool for the link, 0–6000 minutes. */
    minutes_limit?: number;
    /** Per-call cap, 60–1800 seconds. */
    max_call_seconds?: number;
    /** Simultaneous calls, 1–10. */
    max_concurrent?: number;
    /** Calls per caller IP per hour, 1–30. */
    calls_per_ip_hour?: number;
}

export interface AgentChange {
    change_id: string;
    field_path?: string;
    before_jsonb?: any;
    after_jsonb?: any;
    changed_by?: string;
    created_at?: string;
    undone_at?: string | null;
    [key: string]: any;
}

/** What became of one tool on an agent's calls. Everything but `runs` and `no_answer` counts calls. */
export interface FlowToolNumbers {
    calls: number;
    worked: number;
    not_worked: number;
    /** Never worked, and its tries ran out. */
    out_of_tries: number;
    /** Never worked, and the call ended or moved on first. */
    left_midway: number;
    /** The agent was sent its "It fails" way. */
    fell_through: number;
    runs: number;
    no_answer: number;
}

export interface AgentFlowNumbers {
    from: string;
    to: string;
    flows: Array<{
        id: string;
        name: string;
        /** One for each stretch of published versions with the same steps, newest first. */
        periods: Array<{
            version: string;
            since: string;
            until: string | null;
            live: boolean;
            on_call: number;
            flow: Record<string, any>;
            tools: Record<string, FlowToolNumbers>;
        }>;
    }>;
    /** Calls passed to a person (`agent_id` null) or to another agent. */
    passed_on: Array<{ agent_id: string | null; name: string | null; calls: number; worked: number }>;
}

export interface AgentTaskCallReturnField {
    name: string;
    description: string;
    type?: 'string' | 'number' | 'boolean';
}

export interface AgentTaskCallParams {
    to: string;
    on_behalf_of: string;
    instructions: string;
    return_fields: AgentTaskCallReturnField[];
    opening_line?: string;
    /**
     * Refuse the call (422) unless its greeting says an AI is calling and for whom,
     * a recorded call plays the recording notice, and the number is not on the
     * do-not-call list.
     */
    require_notices?: boolean;
    from_number?: string;
    /**
     * Test call: with no `from_number`, dials from a shared Rymi test number (US and
     * India, up to 5 minutes) to a phone this account has confirmed.
     */
    test?: boolean;
}

export interface AgentTaskCallResponse {
    call_id: string;
    agent_id: string;
    status: string;
}

function normalizeAgentPayload<T extends CreateAgentParams | UpdateAgentParams>(data: T): Omit<T, 'prompt'> & { system_prompt?: string } {
    const { prompt, ...rest } = data as any;
    return {
        ...rest,
        ...(!rest.system_prompt && prompt ? { system_prompt: prompt } : {})
    };
}

export interface AgentTest {
    id: string;
    title: string;
    expected: string;
    from_call_id: string | null;
}

export interface AgentTestRun {
    run_id: string;
    status: 'running' | 'completed' | 'failed';
    error: string | null;
    passed: number;
    failed: number;
    credits_used: number;
    started_at: string;
    completed_at: string | null;
    /** Failed tests first. `error` means the test could not run; it is not charged. */
    results: Array<{
        id: string;
        title: string;
        expected: string;
        status: 'pass' | 'fail' | 'error';
        reason: string;
        transcript: Array<{ role: 'agent' | 'caller'; text: string }>;
    }>;
}

export interface AgentTests {
    /** False when agent tests are not switched on for the workspace; the other fields are then missing. */
    enabled: boolean;
    tests: AgentTest[];
    price_credits: number;
    unsupported_reason: string | null;
    last_run: AgentTestRun | null;
}

export class AgentsResource {
    constructor(private client: RymiClient) {}

    /**
     * Retrieve a list of all your AI Agents.
     */
    public async list(params: { limit?: number; offset?: number } = {}): Promise<AgentListResponse> {
        const searchParams = new URLSearchParams();
        if (params.limit !== undefined) searchParams.set('limit', String(params.limit));
        if (params.offset !== undefined) searchParams.set('offset', String(params.offset));
        const query = searchParams.toString();
        return this.client.get<AgentListResponse>(`/agents${query ? `?${query}` : ''}`);
    }

    /**
     * Retrieve a single AI Agent by its unique ID.
     */
    public async retrieve(agentId: string): Promise<Agent> {
        return this.client.get<Agent>(`/agents/${encodeURIComponent(agentId)}`);
    }

    /**
     * Place a one-shot task call through an opted-in agent.
     */
    public async placeTaskCall(
        agentId: string,
        body: AgentTaskCallParams,
    ): Promise<AgentTaskCallResponse> {
        return this.client.post<AgentTaskCallResponse>(`/agents/${encodeURIComponent(agentId)}/task-calls`, body);
    }

    /**
     * Create a new AI Agent with a complete system prompt and voice settings.
     */
    public async create(data: CreateAgentParams): Promise<{ status: 'created'; id: string }> {
        return this.client.post<{ status: 'created'; id: string }>('/agents', normalizeAgentPayload(data));
    }

    /**
     * Update an existing AI Agent's persona or configuration.
     */
    public async update(agentId: string, data: UpdateAgentParams): Promise<{ status: 'updated' }> {
        return this.client.put<{ status: 'updated' }>(`/agents/${encodeURIComponent(agentId)}`, normalizeAgentPayload(data));
    }

    /**
     * Delete an AI Agent permanently.
     */
    public async delete(agentId: string): Promise<{ status: 'deleted'; id: string }> {
        return this.client.delete<{ status: 'deleted'; id: string }>(`/agents/${encodeURIComponent(agentId)}`);
    }

    /** Models and voices you can pick. `disabled_models` lists the ones Rymi switched off, each with `disabled_reason`. */
    public async llmOptions(): Promise<{ models: any[]; voices: any[]; disabled_models?: any[] }> {
        return this.client.get('/agents/llm-options');
    }

    /** Managed SKUs this workspace can use (what each is for, its languages and price per minute), plus ones limited to other countries. */
    public async listManagedSkus(): Promise<{ skus: Array<Record<string, any>>; restricted: Array<{ id: string; label: string; allowedCountries: string[] | null }>; country: string | null }> {
        return this.client.get('/managed-skus');
    }

    /** Voices a managed agent on this SKU can switch to. Set the agent's `voice` to a voice's `id`. */
    public async listManagedSkuVoices(skuId: string, params: { language?: string } = {}): Promise<{ managed_sku_id: string; voices: Array<{ id: string; label?: string; gender?: string | null; languages?: string[] | null; accent?: string | null; description?: string | null; preview_url?: string | null }> }> {
        const qs = params.language ? `?language=${encodeURIComponent(params.language)}` : '';
        return this.client.get(`/managed-skus/${encodeURIComponent(skuId)}/voices${qs}`);
    }

    /** Move an existing agent onto a managed SKU. Keeps its prompt, persona, playbook and tools. */
    public async applyManagedSku(agentId: string, data: { managed_sku_id: string; language?: string }): Promise<{ status: 'success'; agent_kind: 'managed'; managed_sku_id: string; language?: string }> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/apply-managed-sku`, data);
    }

    public async generate(data: { prompt: string; options?: Record<string, any> }): Promise<Record<string, any>> {
        return this.client.post('/agents/generate', data);
    }

    /**
     * List calls made with a specific agent.
     */
    public async listCalls(agentId: string, params: { limit?: number; offset?: number; status?: string } = {}): Promise<AgentCallListResponse> {
        const searchParams = new URLSearchParams();
        if (params.limit !== undefined) searchParams.set('limit', String(params.limit));
        if (params.offset !== undefined) searchParams.set('offset', String(params.offset));
        if (params.status) searchParams.set('status', params.status);
        const query = searchParams.toString();
        return this.client.get<AgentCallListResponse>(`/agents/${encodeURIComponent(agentId)}/calls${query ? `?${query}` : ''}`);
    }

    /**
     * Duplicate an existing agent. The clone gets " (Copy)" appended to its name.
     * Pass `workspaceId` to copy it into another workspace of the same account
     * (you need Admin or Editor there). `workspace_id` in the result is where it landed.
     */
    public async clone(agentId: string, opts?: { workspaceId?: string }): Promise<{ status: 'created'; id: string; workspace_id: string }> {
        return this.client.post<{ status: 'created'; id: string; workspace_id: string }>(
            `/agents/${encodeURIComponent(agentId)}/clone`,
            opts?.workspaceId ? { workspace_id: opts.workspaceId } : {},
        );
    }

    /**
     * Validate an agent's configuration before publishing.
     * Pass agent_id to merge with an existing persisted agent, or supply fields directly.
     */
    public async validatePublish(params: ValidatePublishParams): Promise<Record<string, any>> {
        return this.client.post('/agents/validate-publish', params);
    }

    /**
     * Publish an agent: validate its persisted config and freeze it into the
     * published snapshot the harness/review pipeline reads as the baseline.
     * Returns `{ published: false, blockers }` (HTTP 200) when blockers remain —
     * inspect `blockers` rather than relying on a thrown error.
     */
    public async publish(agentId: string, body: { environment?: 'production' | 'staging'; label?: string | null } = {}): Promise<PublishAgentResponse> {
        return this.client.post<PublishAgentResponse>(`/agents/${encodeURIComponent(agentId)}/publish`, body);
    }

    public async pendingPublish(agentId: string): Promise<{
        agent_id: string;
        pending_publish: {
            id: string;
            status: 'pending' | 'approved' | 'rejected' | 'stale';
            summary: Record<string, unknown> | null;
            review_note: string | null;
            reviewed_at: string | null;
            created_at: string;
        } | null;
    }> {
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/pending-publish`);
    }

    /** Exact counts of what this agent's flows did on its calls. The last 30 days if left out, at most 90. */
    public async flowNumbers(agentId: string, params: { from?: string; to?: string } = {}): Promise<AgentFlowNumbers> {
        const query = new URLSearchParams(Object.entries(params).filter((e): e is [string, string] => Boolean(e[1]))).toString();
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/flow-numbers${query ? `?${query}` : ''}`);
    }

    public async listVersions(agentId: string): Promise<{
        versions: Array<{ id: string; version: number; label: string | null; content_hash: string; created_at: string; environments: Array<'production' | 'staging'> }>;
        production_version_id: string | null;
        staging_version_id: string | null;
    }> {
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/versions`);
    }

    public async pointEnvironment(agentId: string, environment: 'production' | 'staging', versionId: string): Promise<{ environment: 'production' | 'staging'; version_id: string; version: number }> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/environments/${encodeURIComponent(environment)}`, { version_id: versionId });
    }

    /**
     * Validate and apply a flat-diff change-set against the AgentConfig field registry.
     * Does NOT persist — callers must follow up with update().
     */
    public async applyChanges(params: ApplyChangesParams): Promise<ApplyChangesResponse> {
        return this.client.post('/agents/apply-changes', params);
    }

    /**
     * Use AI with Google Search grounding to generate a company description from a website URL.
     */
    public async enrichCompany(params: EnrichCompanyParams): Promise<EnrichCompanyResponse> {
        return this.client.post('/agents/enrich-company', params);
    }

    /**
     * Preview the resolved per-language model stack (STT/LLM/TTS), blockers,
     * warnings, and model diffs for a set of supported languages — without
     * persisting anything.
     */
    public async previewStack(params: PreviewStackParams): Promise<Record<string, any>> {
        return this.client.post('/agents/stack-preview', params);
    }

    /**
     * List the knowledge sources (RAG context) attached to an agent.
     */
    public async listKnowledgeSources(agentId: string): Promise<{ sources: AgentKnowledgeSource[] }> {
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/knowledge-sources`);
    }

    /**
     * Add a knowledge source to an agent from raw text or a URL.
     */
    public async addKnowledgeSource(agentId: string, data: AddKnowledgeSourceParams): Promise<Record<string, any>> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/knowledge-sources`, data);
    }

    /**
     * Every knowledge source in the workspace, with the agents using each one.
     */
    public async listWorkspaceKnowledgeSources(): Promise<{ sources: AgentKnowledgeSource[] }> {
        return this.client.get('/knowledge-sources');
    }

    /**
     * Use a source the workspace already has in this agent too.
     */
    public async linkKnowledgeSource(agentId: string, sourceId: string): Promise<Record<string, any>> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/knowledge-sources/${encodeURIComponent(sourceId)}/link`, {});
    }

    /**
     * Stop using a source in this agent. The source stays in the workspace.
     */
    public async unlinkKnowledgeSource(agentId: string, sourceId: string): Promise<Record<string, any>> {
        return this.client.delete(`/agents/${encodeURIComponent(agentId)}/knowledge-sources/${encodeURIComponent(sourceId)}/link`);
    }

    /**
     * Replace a source's text or link. Every agent using it gets the new content at once, live calls included.
     */
    public async replaceKnowledgeSource(sourceId: string, data: ReplaceKnowledgeSourceParams): Promise<Record<string, any>> {
        return this.client.put(`/knowledge-sources/${encodeURIComponent(sourceId)}`, data);
    }

    /**
     * Delete a source for every agent in the workspace.
     */
    public async deleteWorkspaceKnowledgeSource(sourceId: string): Promise<Record<string, any>> {
        return this.client.delete(`/knowledge-sources/${encodeURIComponent(sourceId)}`);
    }

    /**
     * Remove a knowledge source from an agent. It is deleted when no other agent uses it.
     */
    public async deleteKnowledgeSource(agentId: string, sourceId: string): Promise<Record<string, any>> {
        return this.client.delete(`/agents/${encodeURIComponent(agentId)}/knowledge-sources/${encodeURIComponent(sourceId)}`);
    }

    /**
     * Get the agent's public share link, or `link: null` if none exists.
     * `link_feature: false` means share links are disabled on this deployment.
     */
    public async getShareLink(agentId: string): Promise<{ link_feature: boolean; link: AgentShareLink | null }> {
        const res = await this.client.get<{ link_feature: boolean; link: AgentShareLink | null }>(`/agents/${encodeURIComponent(agentId)}/testers`);
        return { link_feature: res.link_feature, link: res.link };
    }

    /**
     * Create the agent's public share link, or update its settings if one exists.
     */
    public async setShareLink(agentId: string, settings: AgentShareLinkSettings = {}): Promise<{ link: AgentShareLink }> {
        return this.client.put(`/agents/${encodeURIComponent(agentId)}/share-link`, settings);
    }

    /**
     * Issue a new URL for the share link. The old URL stops working immediately.
     */
    public async regenerateShareLink(agentId: string): Promise<{ link: AgentShareLink }> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/share-link/regenerate`, {});
    }

    /**
     * List the recorded configuration changes for an agent (most recent first).
     * Optionally pass an ISO timestamp to only return changes since then.
     */
    public async listChanges(agentId: string, params: { since?: string } = {}): Promise<{ changes: AgentChange[] }> {
        const query = params.since ? `?since=${encodeURIComponent(params.since)}` : '';
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/changes${query}`);
    }

    /**
     * Undo a single recorded configuration change, reverting that field to its
     * previous value. Returns the resulting agent snapshot.
     */
    public async undoChange(agentId: string, changeId: string): Promise<{ ok: boolean; changeId: string; agentSnapshot: Agent }> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/changes/${encodeURIComponent(changeId)}/undo`, {});
    }

    /**
     * Test the saved agent: Rymi chats with it as a few callers and returns a pass/fail list.
     * Starts a run, waits for it (about a minute) and returns it. Costs credits: see `listTests().price_credits`.
     * If it is still running after `timeoutMs` (default 5 minutes) the run comes back with status "running";
     * read it later with `getTestRun`.
     */
    public async test(agentId: string, params: { newTests?: boolean; timeoutMs?: number } = {}): Promise<AgentTestRun> {
        const { run_id } = await this.startTest(agentId, params);
        const deadline = Date.now() + (params.timeoutMs ?? 300_000);
        for (;;) {
            const run = await this.getTestRun(agentId, run_id);
            if (run.status !== 'running' || Date.now() >= deadline) return run;
            await new Promise((resolve) => setTimeout(resolve, 2000));
        }
    }

    /** Start a test run without waiting for it. `newTests` rewrites Rymi's own tests first. */
    public async startTest(agentId: string, params: { newTests?: boolean } = {}): Promise<{ run_id: string; status: 'running'; price_credits: number }> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/test`, params.newTests ? { new_tests: true } : {});
    }

    /** Read a test run: running, completed or failed, with the pass/fail list. */
    public async getTestRun(agentId: string, runId: string): Promise<AgentTestRun> {
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/test/${encodeURIComponent(runId)}`);
    }

    /** The agent's tests, what a run costs, and the last run. */
    public async listTests(agentId: string): Promise<AgentTests> {
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/tests`);
    }

    /** Turn a call into a test. `expected` is one line on what should have happened. */
    public async addTestFromCall(agentId: string, params: { callId: string; expected: string }): Promise<{ test: AgentTest }> {
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/tests`, { call_id: params.callId, expected: params.expected });
    }

    /** Remove a test. */
    public async deleteTest(agentId: string, testId: string): Promise<{ ok: boolean }> {
        return this.client.delete(`/agents/${encodeURIComponent(agentId)}/tests/${encodeURIComponent(testId)}`);
    }

    /**
     * Run the evaluation suite for an agent. mode="synthetic" (default) uses
     * the offline scorer; mode="live" runs the model-driven runner.
     */
    public async runEvals(
        agentId: string,
        params: { mode?: 'synthetic' | 'live'; judge?: boolean } = {},
    ): Promise<Record<string, any>> {
        const query = new URLSearchParams();
        if (params.mode) query.set('mode', params.mode);
        if (params.judge) query.set('judge', '1');
        const qs = query.toString();
        return this.client.post(`/agents/${encodeURIComponent(agentId)}/evals/run${qs ? `?${qs}` : ''}`, {});
    }

    /**
     * Run the eval SUITE across many agents at once (agents × seeded scenarios),
     * bounded by the optional concurrency cap. One eval run is persisted per
     * agent; the aggregate EvalSuiteReport is returned. Pass `judge: true` to
     * supplement the heuristics with the opt-in LLM judge (needs a Gemini key).
     */
    public async runEvalSuite(params: {
        agentIds: string[];
        scenarioIds?: string[];
        concurrency?: number;
        judge?: boolean;
    }): Promise<Record<string, any>> {
        return this.client.post('/agents/evals/suite', params);
    }

    /**
     * List previous evaluation runs for an agent.
     */
    public async listEvalRuns(agentId: string): Promise<Record<string, any>> {
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/evals/runs`);
    }

    /**
     * Retrieve a single evaluation run, including per-scenario scores.
     */
    public async getEvalRun(agentId: string, runId: string): Promise<Record<string, any>> {
        return this.client.get(`/agents/${encodeURIComponent(agentId)}/evals/runs/${encodeURIComponent(runId)}`);
    }
}
