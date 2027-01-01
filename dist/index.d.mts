import { Agent, AgentToolBinding, CampaignAttempt, Campaign, CampaignMember, CampaignReport, CampaignStatus, CampaignType, CampaignGoal, CampaignCompliancePolicy, Contact } from '@rymi/sdk-types';
export * from '@rymi/sdk-types';

interface ClientOptions {
    /**
     * The Rymi secret API key (`rymi_...`)
     */
    apiKey?: string;
    /**
     * The base URL for the API. Defaults to `https://api.rymi.live/v1`
     */
    baseURL?: string;
    /**
     * Custom fetch implementation. Lets embedders route requests without a
     * network socket (e.g. Fastify app.inject). Defaults to global fetch.
     */
    fetch?: typeof globalThis.fetch;
    /**
     * Act in this workspace (sent as `Rymi-Workspace`). Defaults to the
     * `RYMI_WORKSPACE` environment variable, else the key's own workspace.
     */
    workspace?: string;
    /**
     * Allow constructing the client in a browser. A secret key in browser code is visible to every
     * visitor, so the client warns there unless this is true. Only set it for trusted internal tools.
     */
    dangerouslyAllowBrowser?: boolean;
}
/** Prefer the human `message`. Fall back to `error` when that is all the body has. */
declare function apiErrorBody(data: unknown, fallback: string): {
    message: string;
    code?: string;
    retryAfter?: number;
};
declare class RymiError extends Error {
    status?: number;
    code?: string;
    /** Seconds to wait, when the API sent a cooldown. */
    retryAfter?: number;
    constructor(message: string, status?: number, code?: string, retryAfter?: number);
}
declare class RymiClient {
    private apiKey;
    private baseURL;
    private fetchImpl;
    private workspace?;
    constructor(options?: ClientOptions);
    private request;
    get<T>(path: string): Promise<T>;
    post<T>(path: string, body?: any): Promise<T>;
    put<T>(path: string, body?: any): Promise<T>;
    patch<T>(path: string, body?: any): Promise<T>;
    delete<T>(path: string): Promise<T>;
}

interface CreateAgentParams {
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
interface UpdateAgentParams {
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
interface AgentListResponse {
    agents: Agent[];
    total: number;
    offset: number;
    limit: number;
}
interface AgentCallListResponse {
    calls: any[];
    total: number;
    offset: number;
    limit: number;
    agent_id: string;
}
interface ValidatePublishParams {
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
interface PublishValidationIssue {
    severity?: string;
    section?: string;
    title?: string;
    detail?: string;
    [key: string]: any;
}
interface PublishAgentResponse {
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
interface ChangeEntry {
    key: string;
    value: any;
}
interface ApplyChangesParams {
    currentConfig: Record<string, any>;
    changes: ChangeEntry[];
    mode: 'create' | 'edit';
    lenient?: boolean;
}
interface ApplyChangesResponse {
    valid: true;
    config: Record<string, any>;
    applied: ChangeEntry[];
}
interface EnrichCompanyParams {
    companyName: string;
    websiteUrl: string;
}
interface EnrichCompanyResponse {
    enriched: boolean;
    companyDescription?: string;
    knowledgeBase?: any[];
    error?: string;
}
interface PreviewStackParams {
    language?: string | null;
    /** Required, non-empty list of BCP-47 languages to resolve a stack for. */
    supported_languages: string[];
    current_provider_config?: Record<string, any> | null;
}
interface AgentKnowledgeSource {
    id: string;
    kind?: 'text' | 'url';
    title?: string;
    source_uri?: string | null;
    bytes?: number;
    created_at?: string;
    /** Agents of the workspace that use this source. */
    used_by?: {
        id: string;
        name: string;
    }[];
    [key: string]: any;
}
type ReplaceKnowledgeSourceParams = {
    kind: 'text';
    title?: string;
    text: string;
} | {
    kind: 'url';
    title?: string;
    url: string;
};
type AddKnowledgeSourceParams = {
    kind: 'text';
    title: string;
    text: string;
} | {
    kind: 'url';
    title: string;
    url: string;
};
/** A public share link: anyone with the URL can talk to the agent, billed to your workspace. */
interface AgentShareLink {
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
interface AgentShareLinkSettings {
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
interface AgentChange {
    change_id: string;
    field_path?: string;
    before_jsonb?: any;
    after_jsonb?: any;
    changed_by?: string;
    created_at?: string;
    undone_at?: string | null;
    [key: string]: any;
}
interface AgentTaskCallReturnField {
    name: string;
    description: string;
    type?: 'string' | 'number' | 'boolean';
}
interface AgentTaskCallParams {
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
interface AgentTaskCallResponse {
    call_id: string;
    agent_id: string;
    status: string;
}
interface AgentTest {
    id: string;
    title: string;
    expected: string;
    from_call_id: string | null;
}
interface AgentTestRun {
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
        transcript: Array<{
            role: 'agent' | 'caller';
            text: string;
        }>;
    }>;
}
interface AgentTests {
    /** False when agent tests are not switched on for the workspace; the other fields are then missing. */
    enabled: boolean;
    tests: AgentTest[];
    price_credits: number;
    unsupported_reason: string | null;
    last_run: AgentTestRun | null;
}
declare class AgentsResource {
    private client;
    constructor(client: RymiClient);
    /**
     * Retrieve a list of all your AI Agents.
     */
    list(params?: {
        limit?: number;
        offset?: number;
    }): Promise<AgentListResponse>;
    /**
     * Retrieve a single AI Agent by its unique ID.
     */
    retrieve(agentId: string): Promise<Agent>;
    /**
     * Place a one-shot task call through an opted-in agent.
     */
    placeTaskCall(agentId: string, body: AgentTaskCallParams): Promise<AgentTaskCallResponse>;
    /**
     * Create a new AI Agent with a complete system prompt and voice settings.
     */
    create(data: CreateAgentParams): Promise<{
        status: 'created';
        id: string;
    }>;
    /**
     * Update an existing AI Agent's persona or configuration.
     */
    update(agentId: string, data: UpdateAgentParams): Promise<{
        status: 'updated';
    }>;
    /**
     * Delete an AI Agent permanently.
     */
    delete(agentId: string): Promise<{
        status: 'deleted';
        id: string;
    }>;
    /** Models and voices you can pick. `disabled_models` lists the ones Rymi switched off, each with `disabled_reason`. */
    llmOptions(): Promise<{
        models: any[];
        voices: any[];
        disabled_models?: any[];
    }>;
    /** Managed SKUs this workspace can use (what each is for, its languages and price per minute), plus ones limited to other countries. */
    listManagedSkus(): Promise<{
        skus: Array<Record<string, any>>;
        restricted: Array<{
            id: string;
            label: string;
            allowedCountries: string[] | null;
        }>;
        country: string | null;
    }>;
    /** Voices a managed agent on this SKU can switch to. Set the agent's `voice` to a voice's `id`. */
    listManagedSkuVoices(skuId: string, params?: {
        language?: string;
    }): Promise<{
        managed_sku_id: string;
        voices: Array<{
            id: string;
            label?: string;
            gender?: string | null;
            languages?: string[] | null;
            accent?: string | null;
            description?: string | null;
            preview_url?: string | null;
        }>;
    }>;
    /** Move an existing agent onto a managed SKU. Keeps its prompt, persona, playbook and tools. */
    applyManagedSku(agentId: string, data: {
        managed_sku_id: string;
        language?: string;
    }): Promise<{
        status: 'success';
        agent_kind: 'managed';
        managed_sku_id: string;
        language?: string;
    }>;
    generate(data: {
        prompt: string;
        options?: Record<string, any>;
    }): Promise<Record<string, any>>;
    /**
     * List calls made with a specific agent.
     */
    listCalls(agentId: string, params?: {
        limit?: number;
        offset?: number;
        status?: string;
    }): Promise<AgentCallListResponse>;
    /**
     * Duplicate an existing agent. The clone gets " (Copy)" appended to its name.
     * Pass `workspaceId` to copy it into another workspace of the same account
     * (you need Admin or Editor there). `workspace_id` in the result is where it landed.
     */
    clone(agentId: string, opts?: {
        workspaceId?: string;
    }): Promise<{
        status: 'created';
        id: string;
        workspace_id: string;
    }>;
    /**
     * Validate an agent's configuration before publishing.
     * Pass agent_id to merge with an existing persisted agent, or supply fields directly.
     */
    validatePublish(params: ValidatePublishParams): Promise<Record<string, any>>;
    /**
     * Publish an agent: validate its persisted config and freeze it into the
     * published snapshot the harness/review pipeline reads as the baseline.
     * Returns `{ published: false, blockers }` (HTTP 200) when blockers remain —
     * inspect `blockers` rather than relying on a thrown error.
     */
    publish(agentId: string, body?: {
        environment?: 'production' | 'staging';
        label?: string | null;
    }): Promise<PublishAgentResponse>;
    pendingPublish(agentId: string): Promise<{
        agent_id: string;
        pending_publish: {
            id: string;
            status: 'pending' | 'approved' | 'rejected' | 'stale';
            summary: Record<string, unknown> | null;
            review_note: string | null;
            reviewed_at: string | null;
            created_at: string;
        } | null;
    }>;
    listVersions(agentId: string): Promise<{
        versions: Array<{
            id: string;
            version: number;
            label: string | null;
            content_hash: string;
            created_at: string;
            environments: Array<'production' | 'staging'>;
        }>;
        production_version_id: string | null;
        staging_version_id: string | null;
    }>;
    pointEnvironment(agentId: string, environment: 'production' | 'staging', versionId: string): Promise<{
        environment: 'production' | 'staging';
        version_id: string;
        version: number;
    }>;
    /**
     * Validate and apply a flat-diff change-set against the AgentConfig field registry.
     * Does NOT persist — callers must follow up with update().
     */
    applyChanges(params: ApplyChangesParams): Promise<ApplyChangesResponse>;
    /**
     * Use AI with Google Search grounding to generate a company description from a website URL.
     */
    enrichCompany(params: EnrichCompanyParams): Promise<EnrichCompanyResponse>;
    /**
     * Preview the resolved per-language model stack (STT/LLM/TTS), blockers,
     * warnings, and model diffs for a set of supported languages — without
     * persisting anything.
     */
    previewStack(params: PreviewStackParams): Promise<Record<string, any>>;
    /**
     * List the knowledge sources (RAG context) attached to an agent.
     */
    listKnowledgeSources(agentId: string): Promise<{
        sources: AgentKnowledgeSource[];
    }>;
    /**
     * Add a knowledge source to an agent from raw text or a URL.
     */
    addKnowledgeSource(agentId: string, data: AddKnowledgeSourceParams): Promise<Record<string, any>>;
    /**
     * Every knowledge source in the workspace, with the agents using each one.
     */
    listWorkspaceKnowledgeSources(): Promise<{
        sources: AgentKnowledgeSource[];
    }>;
    /**
     * Use a source the workspace already has in this agent too.
     */
    linkKnowledgeSource(agentId: string, sourceId: string): Promise<Record<string, any>>;
    /**
     * Stop using a source in this agent. The source stays in the workspace.
     */
    unlinkKnowledgeSource(agentId: string, sourceId: string): Promise<Record<string, any>>;
    /**
     * Replace a source's text or link. Every agent using it gets the new content at once, live calls included.
     */
    replaceKnowledgeSource(sourceId: string, data: ReplaceKnowledgeSourceParams): Promise<Record<string, any>>;
    /**
     * Delete a source for every agent in the workspace.
     */
    deleteWorkspaceKnowledgeSource(sourceId: string): Promise<Record<string, any>>;
    /**
     * Remove a knowledge source from an agent. It is deleted when no other agent uses it.
     */
    deleteKnowledgeSource(agentId: string, sourceId: string): Promise<Record<string, any>>;
    /**
     * Get the agent's public share link, or `link: null` if none exists.
     * `link_feature: false` means share links are disabled on this deployment.
     */
    getShareLink(agentId: string): Promise<{
        link_feature: boolean;
        link: AgentShareLink | null;
    }>;
    /**
     * Create the agent's public share link, or update its settings if one exists.
     */
    setShareLink(agentId: string, settings?: AgentShareLinkSettings): Promise<{
        link: AgentShareLink;
    }>;
    /**
     * Issue a new URL for the share link. The old URL stops working immediately.
     */
    regenerateShareLink(agentId: string): Promise<{
        link: AgentShareLink;
    }>;
    /**
     * List the recorded configuration changes for an agent (most recent first).
     * Optionally pass an ISO timestamp to only return changes since then.
     */
    listChanges(agentId: string, params?: {
        since?: string;
    }): Promise<{
        changes: AgentChange[];
    }>;
    /**
     * Undo a single recorded configuration change, reverting that field to its
     * previous value. Returns the resulting agent snapshot.
     */
    undoChange(agentId: string, changeId: string): Promise<{
        ok: boolean;
        changeId: string;
        agentSnapshot: Agent;
    }>;
    /**
     * Test the saved agent: Rymi chats with it as a few callers and returns a pass/fail list.
     * Starts a run, waits for it (about a minute) and returns it. Costs credits: see `listTests().price_credits`.
     * If it is still running after `timeoutMs` (default 5 minutes) the run comes back with status "running";
     * read it later with `getTestRun`.
     */
    test(agentId: string, params?: {
        newTests?: boolean;
        timeoutMs?: number;
    }): Promise<AgentTestRun>;
    /** Start a test run without waiting for it. `newTests` rewrites Rymi's own tests first. */
    startTest(agentId: string, params?: {
        newTests?: boolean;
    }): Promise<{
        run_id: string;
        status: 'running';
        price_credits: number;
    }>;
    /** Read a test run: running, completed or failed, with the pass/fail list. */
    getTestRun(agentId: string, runId: string): Promise<AgentTestRun>;
    /** The agent's tests, what a run costs, and the last run. */
    listTests(agentId: string): Promise<AgentTests>;
    /** Turn a call into a test. `expected` is one line on what should have happened. */
    addTestFromCall(agentId: string, params: {
        callId: string;
        expected: string;
    }): Promise<{
        test: AgentTest;
    }>;
    /** Remove a test. */
    deleteTest(agentId: string, testId: string): Promise<{
        ok: boolean;
    }>;
    /**
     * Run the evaluation suite for an agent. mode="synthetic" (default) uses
     * the offline scorer; mode="live" runs the model-driven runner.
     */
    runEvals(agentId: string, params?: {
        mode?: 'synthetic' | 'live';
        judge?: boolean;
    }): Promise<Record<string, any>>;
    /**
     * Run the eval SUITE across many agents at once (agents × seeded scenarios),
     * bounded by the optional concurrency cap. One eval run is persisted per
     * agent; the aggregate EvalSuiteReport is returned. Pass `judge: true` to
     * supplement the heuristics with the opt-in LLM judge (needs a Gemini key).
     */
    runEvalSuite(params: {
        agentIds: string[];
        scenarioIds?: string[];
        concurrency?: number;
        judge?: boolean;
    }): Promise<Record<string, any>>;
    /**
     * List previous evaluation runs for an agent.
     */
    listEvalRuns(agentId: string): Promise<Record<string, any>>;
    /**
     * Retrieve a single evaluation run, including per-scenario scores.
     */
    getEvalRun(agentId: string, runId: string): Promise<Record<string, any>>;
}

interface ListCallsParams {
    limit?: number;
    offset?: number;
    cursor?: string;
    /** One status, or several separated by commas. */
    status?: string;
    /** Only calls handled by this agent. */
    agent_id?: string;
    /** Start of range; a date is a whole UTC day, a date-time an exact moment. */
    from?: string;
    /** End of range; a date is a whole UTC day, a date-time an exact moment. */
    to?: string;
    /** Shortest call to include, in seconds. */
    min_duration?: number;
    /** Longest call to include, in seconds. */
    max_duration?: number;
    /** Part of a phone number or a fanout id. */
    search?: string;
    /** Filter to single calls or multi-recipient fanout calls. */
    kind?: 'single' | 'fanout';
}
interface CallRecord {
    id: string;
    agent_id: string;
    room_name: string;
    status: 'queued' | 'ringing' | 'in_progress' | 'completed' | 'failed' | 'busy' | 'canceled';
    duration_seconds?: number;
    started_at?: string;
    ended_at?: string;
    participants?: Array<{
        id: string;
        role: 'agent' | 'customer' | 'observer';
        transport: 'webrtc' | 'pstn' | 'sip' | 'internal';
        identity: string;
        status: string;
    }>;
    metadata?: Record<string, any>;
    intelligence_status?: string;
    participant_count?: number;
    primary_participant?: Record<string, any> | null;
    total_cost?: number;
    provider_cost?: number | null;
    provider_cost_breakdown?: Record<string, any> | null;
    provider_cost_calculated_at?: string | null;
    bill_duration?: number;
}
interface CallListResponse {
    calls: CallRecord[];
    total: number;
    limit: number;
    offset: number;
    next_cursor?: string | null;
}
interface CreateCallParams {
    agent_id: string;
    participants: Array<{
        transport: 'webrtc' | 'pstn';
        identity: string;
        from_number?: string;
        metadata?: Record<string, any>;
    }>;
    metadata?: Record<string, any>;
    variables?: Record<string, any>;
    post_call?: Record<string, any>;
    /** Test call (not for publishable keys): marks metadata.source as mcp_test and uses the shared test number when no from_number is set. */
    test?: boolean;
    use_test_pool?: boolean;
}
interface BatchCallParams {
    agent_id: string;
    to?: string[];
    recipients?: Array<{
        to?: string;
        identity?: string;
        phone?: string;
        phone_number?: string;
        from_number?: string;
        metadata?: Record<string, any>;
    }>;
    from_number?: string;
    batch_id?: string;
    metadata?: Record<string, any>;
    variables?: Record<string, any>;
    post_call?: Record<string, any>;
}
interface FanoutCallParams {
    agent_id: string;
    to?: string[];
    recipients?: Array<{
        to?: string;
        identity?: string;
        phone?: string;
        phone_number?: string;
        from_number?: string;
        metadata?: Record<string, any>;
    }>;
    from_number?: string;
    /** Preferred tracking id for this fanout. Falls back to batch_id, then auto-generated. */
    fanout_id?: string;
    /** Compatibility alias for fanout_id. */
    batch_id?: string;
    metadata?: Record<string, any>;
    variables?: Record<string, any>;
    post_call?: Record<string, any>;
}
interface CreateCallResponse {
    id: string;
    room_name: string;
    status: string;
    participants: Array<{
        id: string;
        transport: 'webrtc' | 'pstn';
        identity: string;
        status: string;
        access?: {
            url: string;
            token: string;
        };
        telephony_leg_id?: string;
        job_id?: string;
    }>;
    agent?: {
        id: string;
        name: string;
    };
}
declare class CallsResource {
    private client;
    constructor(client: RymiClient);
    /**
     * Retrieve a list of all previous and active calls.
     */
    list(params?: ListCallsParams): Promise<CallListResponse>;
    /**
     * Retrieve calls currently in progress.
     */
    active(params?: ListCallsParams): Promise<CallListResponse>;
    /**
     * Retrieve details, transcripts, and analysis of a single call by its unique ID.
     */
    retrieve(callId: string): Promise<CallRecord>;
    /**
     * Dispatch an outbound phone call securely using your configured carrier.
     */
    create(data: CreateCallParams): Promise<CreateCallResponse>;
    /**
     * Group call fanout: dial up to 500 PSTN participants into a single call room.
     * Every recipient joins the same call. For independent per-recipient attempts,
     * retries, and reports, use `campaigns` instead.
     */
    fanout(data: FanoutCallParams): Promise<CreateCallResponse & {
        fanout_id: string;
        batch_id: string;
        queued: number;
    }>;
    /**
     * Compatibility alias for {@link fanout}. Creates one call room with multiple
     * PSTN participants. Queue up to 500 outbound PSTN recipients in one request.
     */
    batch(data: BatchCallParams): Promise<CreateCallResponse & {
        batch_id: string;
        queued: number;
    }>;
    summary(callId: string): Promise<Record<string, any>>;
    transcript(callId: string): Promise<Record<string, any>>;
    recording(callId: string): Promise<Record<string, any>>;
    reprocess(callId: string): Promise<Record<string, any>>;
    /** Force-end an active call. Irreversible: closes the LiveKit room and hangs up the phone. The call turns `completed`, with its duration and cost, a few seconds later. */
    end(callId: string): Promise<{
        status: string;
        id: string;
        message: string;
    }>;
    /** Add one or more participants to a live call. */
    addParticipants(callId: string, data: {
        participants: CreateCallParams['participants'];
    }): Promise<CreateCallResponse>;
    queueStats(): Promise<Record<string, number>>;
}

interface DncEntry {
    id?: string;
    phone: string;
    reason?: string;
    created_at?: string;
}
interface DncListResponse {
    dnc_entries: DncEntry[];
    total: number;
    offset: number;
    limit: number;
}
interface DncCheckResult {
    phone_number: string;
    normalized: string | null;
    blocked: boolean;
    valid: boolean;
}
/**
 * Do-Not-Call registry. Numbers are normalized to E.164 server-side on both
 * write and read, so any input format is accepted.
 */
declare class DncResource {
    private client;
    constructor(client: RymiClient);
    /** List all DNC entries for the tenant. */
    list(params?: {
        limit?: number;
        offset?: number;
    }): Promise<DncListResponse>;
    /** Add a single number to the Do-Not-Call registry. */
    add(data: {
        phone_number: string;
        reason?: string;
    }): Promise<{
        status: 'blocklisted';
        phone_number: string;
    }>;
    /** Add up to 1000 numbers in one request. Invalid numbers are skipped and returned in `invalid`. */
    addBatch(data: {
        phone_numbers: string[];
        reason?: string;
    }): Promise<{
        status: 'blocklisted';
        count: number;
        invalid_count: number;
        invalid: string[];
    }>;
    /** Check up to 500 numbers without adding them. Read-only. */
    check(data: {
        phone_numbers: string[];
    }): Promise<{
        results: DncCheckResult[];
        blocked_count: number;
        total_checked: number;
    }>;
    /** Remove a number from the registry (re-enables outbound to it). */
    remove(phone: string): Promise<{
        status: 'removed';
        phone: string;
    }>;
}

interface NumberRecord {
    id?: string;
    number?: string;
    phone_number?: string;
    provider?: 'plivo' | 'twilio' | 'vonage' | 'telnyx';
    capabilities?: string[];
    price?: string | number;
    monthly_price?: number;
    agent_id?: string | null;
    assigned_agent_id?: string | null;
    created_at?: string;
    /** Carrier inbound-webhook provisioning state (set once an agent is attached). */
    webhook_status?: 'configured' | 'manual_required' | 'failed' | null;
    webhook_url?: string | null;
    webhook_error?: string | null;
    last_inbound_at?: string | null;
}
/** Outcome of carrier inbound-webhook auto-provisioning. */
interface WebhookProvisionResult {
    status: 'configured' | 'manual_required' | 'failed' | 'no_carrier';
    provider: string | null;
    webhookUrl: string | null;
    verified: boolean;
    error?: string;
}
declare class NumbersResource {
    private client;
    constructor(client: RymiClient);
    /**
     * Retrieve a list of all phone numbers assigned to your Rymi account.
     */
    list(params?: {
        limit?: number;
        offset?: number;
    }): Promise<{
        numbers: NumberRecord[];
        total: number;
        offset: number;
        limit: number;
    }>;
    register(number: string, params?: {
        agent_id?: string;
        sip_trunk_id?: string;
    }): Promise<{
        status: 'registered';
        number: string;
        agent_id: string | null;
        webhook: WebhookProvisionResult | null;
    }>;
    attach(number: string, agentId: string): Promise<{
        status: 'attached';
        agent_id: string;
        number: string;
        webhook: WebhookProvisionResult | null;
    }>;
    /** Clear the agent association without deregistering the number. */
    detach(number: string): Promise<{
        status: 'detached';
        number: string;
    }>;
    /** Re-run carrier inbound-webhook auto-provisioning for a number. */
    provisionWebhook(number: string): Promise<{
        number: string;
        webhook: WebhookProvisionResult;
    }>;
    remove(number: string): Promise<{
        status: 'removed';
        number: string;
    }>;
}

interface WebhookRecord {
    id: string;
    url: string;
    events: string[];
    alert_email?: string | null;
    created_at?: string;
}
declare class WebhooksResource {
    private client;
    constructor(client: RymiClient);
    /** List registered webhook endpoints. The signing secret is never returned. */
    list(params?: {
        limit?: number;
        offset?: number;
    }): Promise<{
        webhooks: WebhookRecord[];
        total: number;
        offset: number;
        limit: number;
    }>;
    /** Register a webhook. `url` must be public https. `secret` must be 16–256 chars. */
    create(data: {
        url: string;
        events: string[];
        secret: string;
        alert_email?: string;
    }): Promise<{
        status: 'registered';
    }>;
    /** Update a webhook. Only provided fields change. Pass `secret` to rotate it. */
    update(id: string, data: {
        url?: string;
        events?: string[];
        secret?: string;
        alert_email?: string | null;
    }): Promise<{
        status: 'updated';
        id: string;
    }>;
    /** Delete a webhook endpoint. */
    delete(id: string): Promise<{
        status: 'deleted';
        id: string;
    }>;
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
    verifySignature(payload: string, signatureHeader: string, timestampHeader: string, webhookSecret: string, toleranceMillis?: number): boolean;
}

interface PublishableKeyRecord {
    id: string;
    key_prefix: string;
    agent_id: string;
    label: string;
    allowed_channels: Array<'web' | 'phone'>;
    audience: 'sdk' | 'landing_demo';
    default_from_number: string | null;
    /** Websites whose pages may use the key. Empty means any website. */
    allowed_origins: string[];
    created_at: string;
}
interface CreatePublishableKeyParams {
    agent_id: string;
    label: string;
    allowed_channels?: Array<'web' | 'phone'>;
    audience?: 'sdk' | 'landing_demo';
    default_from_number?: string | null;
    /** Websites whose pages may use the key, such as `https://example.com` or `http://localhost:*`. Up to 20; empty means any website. */
    allowed_origins?: string[];
}
interface UpdatePublishableKeyParams {
    /** Replaces the list. `[]` allows any website. */
    allowed_origins: string[];
    label?: string;
}
type SecretKeyKind = 'account' | 'workspace';
interface CreateSecretKeyParams {
    kind: SecretKeyKind;
    scopes: string[];
    label?: string;
}
/** The raw `key` is returned only by `create`. */
interface CreatedSecretKey {
    id: string;
    key: string;
    key_prefix: string;
    kind: SecretKeyKind;
    scopes: string[];
    label: string | null;
    created_at: string;
}
interface KeySelf {
    kind: SecretKeyKind;
    account_id: string | null;
    workspace_id: string | null;
    scopes: string[];
    legacy: boolean;
}
declare class KeysResource {
    private client;
    constructor(client: RymiClient);
    /** Create a secret key. The raw `key` is returned only by this call. */
    create(data: CreateSecretKeyParams): Promise<CreatedSecretKey>;
    /** Kind, scopes, and legacy flag for the key authenticating this client. */
    self(): Promise<KeySelf>;
    listPublishable(): Promise<{
        keys: PublishableKeyRecord[];
    }>;
    createPublishable(data: CreatePublishableKeyParams): Promise<CreatePublishableKeyParams & {
        key: string;
    }>;
    /** Change the websites a publishable key works on. */
    updatePublishable(id: string, data: UpdatePublishableKeyParams): Promise<{
        key: PublishableKeyRecord;
    }>;
    revokePublishable(id: string): Promise<{
        success: true;
    }>;
}

type TelephonyProvider = 'plivo' | 'twilio' | 'vonage' | 'telnyx';
interface ConnectTelephonyParams {
    provider: TelephonyProvider;
    auth_id?: string;
    auth_token?: string;
    api_key?: string;
    api_secret?: string;
    signature_secret?: string;
    /** Telnyx Ed25519 webhook signing secret (optional). */
    auth_secret?: string;
}
declare class TelephonyResource {
    private client;
    constructor(client: RymiClient);
    connect(data: ConnectTelephonyParams): Promise<{
        status: 'connected';
        provider: TelephonyProvider;
        account_name: string;
        message: string;
    }>;
    disconnect(): Promise<{
        status: 'disconnected';
        message: string;
    }>;
    status(): Promise<{
        connected: boolean;
        provider: TelephonyProvider | null;
        account_name: string | null;
        account_country: string | null;
    }>;
    numbers(): Promise<{
        numbers: any[];
    }>;
    line(): Promise<{
        has_line: boolean;
        line: {
            id: string;
            country: 'IN' | 'US';
            status: string;
            phone_number: string | null;
            kyc_status: string;
            kyc_rejection_reason: string | null;
            kyc_missing: string[];
            terms_accepted: boolean;
            terms_version: string | null;
            terms_current: boolean;
            outbound_suspended: boolean;
            suspended_reason: string | null;
            max_concurrent_calls: number | null;
            max_minutes_per_day: number | null;
            rental_paid_through: string | null;
            unpaid_since: string | null;
            release_at: string | null;
            activation_agent_id: string | null;
            kyc_documents: Array<{
                document_type_id: string;
                name: string;
                description: string;
                uploaded: boolean;
                filename: string | null;
            }> | null;
            monthly_rental_credits: number | null;
        } | null;
        available: {
            IN: boolean;
            US: boolean;
        };
    }>;
    requestLine(params: {
        country: 'IN' | 'US';
        handoff?: 'studio' | 'whatsapp' | 'both';
        /** India only: the answer to "Is your business a bank, NBFC, insurer or other financial service?". `true` is refused with `financial_services`. */
        financial_services?: boolean;
    }): Promise<{
        line_id: string;
        country: 'IN' | 'US';
        status: string;
        studio_url: string;
        whatsapp_handoff_sent: boolean;
        /** India: the stored answer; `null` until it is given. */
        financial_services: boolean | null;
        /** India: present while the question is unanswered. The line can't activate until it is answered. */
        financial_services_question?: string;
    }>;
    acceptLineTerms(): Promise<{
        ok: boolean;
        line_id: string;
        terms_version: string;
        terms_url: string;
    }>;
    submitLineKyc(params: {
        fields?: Record<string, string>;
        document?: {
            filename: string;
            mime_type: string;
            content_base64: string;
            document_type_id?: string;
        };
        submit?: boolean;
    }): Promise<{
        ok: boolean;
        line_id: string;
        kyc_status: string;
        kyc_missing: string[];
        submitted: boolean;
    }>;
    /**
     * Buy the line's number, attach it to a published agent and charge the first
     * month from credits. India lines with KYC still in review answer
     * `{ waiting_for_kyc: true }` and activate once verification is approved.
     */
    activateLine(params: {
        agent_id: string;
    }): Promise<{
        ok: true;
        phone_number: string;
        charged_credits: number;
    } | {
        waiting_for_kyc: true;
    }>;
    /**
     * Release the line's number back to the carrier and stop its monthly rental.
     * Final: the same number can't be recovered. A line still setting up is cancelled.
     */
    releaseLine(): Promise<{
        ok: true;
        released_number: string | null;
    }>;
}

interface UsageSummary {
    voice_runtime: {
        remaining_minutes: number;
        status: string;
    };
    studio_ai?: {
        used_units?: number;
        included_units?: number | null;
        quota_percent?: number;
        status?: string;
        overage_enabled?: boolean;
    };
    post_call_intelligence?: {
        status?: string;
        used_units?: number;
    };
}
declare class BillingResource {
    private client;
    constructor(client: RymiClient);
    /**
     * Lane-aware usage summary: remaining voice-runtime minutes, Studio AI unit
     * usage, and post-call intelligence usage. Voice balance is reported in
     * MINUTES (the customer-facing unit), not dollars.
     */
    usageSummary(): Promise<UsageSummary>;
    /** Estimate the cost of a call for a custom model stack and duration. */
    estimate(data?: {
        stt_model?: string;
        llm_model?: string;
        tts_model?: string;
        duration_seconds?: number;
    }): Promise<Record<string, any>>;
    /** Configure auto-recharge. Server rejects (400) if enabled && pack_usd <= threshold_usd. */
    setAutoRecharge(data: {
        enabled?: boolean;
        pack_usd?: number;
        threshold_usd?: number;
    }): Promise<{
        ok: true;
    }>;
    /** Configure spend-alert preferences. */
    setAlerts(data: {
        thresholds_usd?: number[];
        low_balance_pct?: number;
        email_enabled?: boolean;
    }): Promise<{
        ok: true;
    }>;
    /** Set the billing country. Locked after the first paid invoice (409 billing_country_locked). */
    setCountry(billingCountry: string): Promise<{
        ok: true;
        billing_country: string;
    }>;
    /** List available monthly plans (Solo, Team, Scale). Returns 404 when RYMI_PLANS is off. */
    listPlans(): Promise<Record<string, any>>;
    /** Get the account's current plan and credit state. */
    getPlan(): Promise<Record<string, any>>;
    /** Turn off auto-renewal on the current monthly plan so it expires to Pay As You Go. */
    cancelPlan(): Promise<Record<string, any>>;
    /** Schedule a downgrade to a cheaper plan (free, solo, or team) at the next renewal. */
    downgradePlan(data: {
        plan_id: 'free' | 'solo' | 'team';
    }): Promise<Record<string, any>>;
}

interface AgentTemplateSummary {
    id?: string;
    slug?: string;
    label?: string;
    description?: string;
    icon?: string;
    color?: string;
    defaults?: Record<string, any>;
    [key: string]: any;
}
declare class TemplatesResource {
    private client;
    constructor(client: RymiClient);
    /**
     * List published agent templates available to the current tenant. Use a
     * template's `defaults` as the starting config for create_agent.
     */
    list(): Promise<{
        templates: AgentTemplateSummary[];
        source?: string;
    }>;
}

interface ListCampaignsParams {
    limit?: number;
    offset?: number;
    status?: CampaignStatus;
    type?: CampaignType;
    agent_id?: string;
}
interface CampaignListResponse {
    campaigns: Campaign[];
    total: number;
    offset: number;
    limit: number;
}
interface CreateCampaignParams {
    agent_id: string;
    type: CampaignType;
    name: string;
    goal?: CampaignGoal;
    schedule_policy?: Record<string, unknown>;
    retry_policy?: Record<string, unknown>;
    concurrency_policy?: Record<string, unknown>;
    automation_policy?: Record<string, unknown>;
    reporting_policy?: Record<string, unknown>;
    compliance_policy?: CampaignCompliancePolicy;
    metadata?: Record<string, unknown>;
}
interface UpdateCampaignParams {
    name?: string;
    goal?: CampaignGoal;
    schedule_policy?: Record<string, unknown>;
    retry_policy?: Record<string, unknown>;
    concurrency_policy?: Record<string, unknown>;
    automation_policy?: Record<string, unknown>;
    reporting_policy?: Record<string, unknown>;
    compliance_policy?: CampaignCompliancePolicy;
    post_call_config_override?: Record<string, unknown>;
    metadata?: Record<string, unknown>;
}
interface LaunchBlocker {
    code: string;
    ok: boolean;
    detail?: string;
}
interface LaunchCampaignResponse {
    campaign: Campaign;
    blockers: LaunchBlocker[];
}
/**
 * GET /campaigns/:id/report response. Extends the shared CampaignReport with
 * the report-endpoint-only derived fields (top failure reasons + cost per
 * success) that the API adds on top of the persisted shape.
 */
interface CampaignReportResponse extends CampaignReport {
    distributions: CampaignReport['distributions'] & {
        top_failure_reasons: Array<{
            reason: string;
            count: number;
        }>;
        cost_per_success_credits: number;
    };
}
interface ListCampaignMembersParams {
    limit?: number;
    offset?: number;
    status?: string;
}
interface CampaignMemberListResponse {
    members: CampaignMember[];
    total: number;
    offset: number;
    limit: number;
}
interface AddCampaignMembersParams {
    contact_ids: string[];
    variables_override?: Record<string, string>;
}
interface ImportCampaignMembersParams {
    contacts?: Array<Record<string, unknown>>;
    csv?: string;
}
interface ImportCampaignMembersResponse {
    created: number;
    merged: number;
    /** Members attached to the campaign in this import. */
    attached: number;
    invalid: Array<{
        row: number;
        reason: string;
    }>;
}
interface UpdateCampaignMemberParams {
    status?: string;
    variables_override?: Record<string, string>;
    next_attempt_at?: string;
}
declare class CampaignMembersResource {
    private client;
    constructor(client: RymiClient);
    /** List a campaign's members, paginated. */
    list(campaignId: string, params?: ListCampaignMembersParams): Promise<CampaignMemberListResponse>;
    /** Attach existing contacts to a campaign as members. */
    add(campaignId: string, data: AddCampaignMembersParams): Promise<{
        members: CampaignMember[];
    }>;
    /** Import inline contact rows (JSON or CSV): creates/merges contacts and attaches members in one call. */
    import(campaignId: string, data: ImportCampaignMembersParams): Promise<ImportCampaignMembersResponse>;
    /** Update a campaign member (status, variables, next attempt time). */
    update(campaignId: string, memberId: string, data: UpdateCampaignMemberParams): Promise<{
        member: CampaignMember;
    }>;
    /** Remove a member from a campaign. */
    remove(campaignId: string, memberId: string): Promise<{
        status: 'deleted';
        id: string;
    }>;
}
interface CampaignRoute {
    id: string;
    tenant_id: string;
    campaign_id: string;
    phone_number: string;
    schedule: Record<string, unknown>;
    active: boolean;
    created_at: string;
    updated_at: string;
}
interface ListCampaignRoutesParams {
    limit?: number;
    offset?: number;
}
interface CampaignRouteListResponse {
    routes: CampaignRoute[];
    total: number;
    offset: number;
    limit: number;
}
interface CreateCampaignRouteParams {
    phone_number: string;
    schedule?: Record<string, unknown>;
    active?: boolean;
}
interface UpdateCampaignRouteParams {
    schedule?: Record<string, unknown>;
    active?: boolean;
}
declare class CampaignRoutesResource {
    private client;
    constructor(client: RymiClient);
    /** List a campaign's inbound routing rules. */
    list(campaignId: string, params?: ListCampaignRoutesParams): Promise<CampaignRouteListResponse>;
    /** Bind an owned phone number to this campaign for inbound routing. Only one active route per number is allowed. */
    create(campaignId: string, data: CreateCampaignRouteParams): Promise<{
        route: CampaignRoute;
    }>;
    /** Update an inbound route's schedule or active flag. */
    update(campaignId: string, routeId: string, data: UpdateCampaignRouteParams): Promise<{
        route: CampaignRoute;
    }>;
    /** Delete an inbound route. */
    delete(campaignId: string, routeId: string): Promise<{
        status: 'deleted';
        id: string;
    }>;
}
interface ListCampaignAttemptsParams {
    limit?: number;
    offset?: number;
    status?: string;
}
interface CampaignAttemptListResponse {
    attempts: CampaignAttempt[];
    total: number;
    offset: number;
    limit: number;
}
interface CampaignResultRow {
    member_id: string;
    name: string | null;
    phone: string | null;
    custom_fields: Record<string, unknown>;
    member_status: string | null;
    outcome: string | null;
    attempts: number;
    call_id: string | null;
    call_status: string | null;
    duration_seconds: number | null;
    analysis_status: string | null;
    sentiment: string | null;
    summary: string | null;
    answers: Record<string, unknown> | null;
    error_code: string | null;
}
interface CampaignResultsResponse {
    campaign_status: string | null;
    results: CampaignResultRow[];
    total: number;
    pending: number;
    offset: number;
    limit: number;
}
interface ListCampaignBatchesParams {
    limit?: number;
    offset?: number;
}
interface CampaignBatch {
    id: string;
    tenant_id: string;
    campaign_id: string;
    batch_key: string;
    status: string;
    selected_count: number;
    queued_count: number;
    completed_count: number;
    failed_count: number;
    started_at?: string | null;
    completed_at?: string | null;
    created_at: string;
}
interface CampaignBatchListResponse {
    batches: CampaignBatch[];
    total: number;
    offset: number;
    limit: number;
}
interface ListCampaignFollowupsParams {
    limit?: number;
    offset?: number;
    status?: string;
}
interface CampaignFollowupJob {
    id: string;
    tenant_id: string;
    campaign_id: string;
    campaign_attempt_id?: string | null;
    campaign_member_id?: string | null;
    kind: string;
    status: string;
    scheduled_at: string;
    consent_checked: boolean;
    capability_checked: boolean;
    idempotency_key: string;
    payload: Record<string, unknown>;
    result?: Record<string, unknown> | null;
    created_at: string;
    updated_at: string;
}
interface CampaignFollowupListResponse {
    followups: CampaignFollowupJob[];
    total: number;
    offset: number;
    limit: number;
}
interface CampaignSuggestion {
    id: string;
    tenant_id: string;
    campaign_id: string;
    category: string;
    evidence: Record<string, unknown>;
    proposal: Record<string, unknown>;
    status: 'proposed' | 'accepted' | 'dismissed';
    created_by_model?: string | null;
    created_at: string;
    updated_at: string;
}
interface ImproveCampaignResponse {
    suggestions: CampaignSuggestion[];
}
interface ListCampaignSuggestionsParams {
    limit?: number;
    offset?: number;
    status?: string;
}
interface CampaignSuggestionListResponse {
    suggestions: CampaignSuggestion[];
    total: number;
    offset: number;
    limit: number;
}
/** A campaign's lead-intake URL settings. The URL itself is only returned on create/rotate. */
interface CampaignIntake {
    enabled: true;
    assume_voice_consent: boolean;
    default_country: string | null;
    created_at: string;
    rotated_at: string;
    last_used_at: string | null;
}
interface CampaignIntakeSettings {
    /** Treat every lead posted to the URL as having voice consent (e.g. a subscribe form with a consent line). */
    assume_voice_consent?: boolean;
    /** ISO-3166 alpha-2 (e.g. "IN") used for numbers posted without a +country code. */
    default_country?: string | null;
}
declare class CampaignIntakeResource {
    private client;
    constructor(client: RymiClient);
    /** Get the campaign's lead-intake settings, or `intake: null` if it has none. */
    get(campaignId: string): Promise<{
        intake: CampaignIntake | null;
    }>;
    /** Create the lead-intake URL (returned once as `url`), or update its settings (`url: null`). */
    set(campaignId: string, settings?: CampaignIntakeSettings): Promise<{
        intake: CampaignIntake;
        url: string | null;
    }>;
    /** Issue a new URL. The old one stops accepting leads immediately. */
    rotate(campaignId: string): Promise<{
        intake: CampaignIntake;
        url: string;
    }>;
    /** Remove the lead-intake URL. */
    disable(campaignId: string): Promise<void>;
}
declare class CampaignsResource {
    private client;
    members: CampaignMembersResource;
    routes: CampaignRoutesResource;
    intake: CampaignIntakeResource;
    constructor(client: RymiClient);
    /** List campaigns for the authenticated tenant, paginated. */
    list(params?: ListCampaignsParams): Promise<CampaignListResponse>;
    /** Create a new campaign in draft status against a published agent. */
    create(data: CreateCampaignParams): Promise<{
        campaign: Campaign;
    }>;
    /** Retrieve a single campaign by id. */
    get(campaignId: string): Promise<{
        campaign: Campaign;
    }>;
    /** Update campaign policy/goal fields. Status and lifecycle fields are not writable here. */
    update(campaignId: string, data: UpdateCampaignParams): Promise<{
        campaign: Campaign;
    }>;
    /**
     * Launch a campaign: validates launch blockers, then stamps
     * `launched_at` + `agent_snapshot_id`, flips members to `ready`, and
     * transitions status to `running`.
     */
    launch(campaignId: string): Promise<LaunchCampaignResponse>;
    /** Evaluate launch blockers without launching (dry run). Safe from any status. */
    launchBlockers(campaignId: string): Promise<{
        blockers: LaunchBlocker[];
        launchable: boolean;
    }>;
    /** Pause a running campaign. In-flight calls finish naturally. */
    pause(campaignId: string): Promise<{
        campaign: Campaign;
    }>;
    /** Resume a paused campaign. */
    resume(campaignId: string): Promise<{
        campaign: Campaign;
    }>;
    /** Archive a campaign. Terminal — the scheduler never selects work for it again. */
    archive(campaignId: string): Promise<{
        campaign: Campaign;
    }>;
    /** Read the campaign report: `stat_*` summary counters + outcome/sentiment/hourly/snapshot distributions. */
    report(campaignId: string): Promise<CampaignReportResponse>;
    /** List a campaign's dial attempts, paginated. */
    attempts(campaignId: string, params?: ListCampaignAttemptsParams): Promise<CampaignAttemptListResponse>;
    /** List one result row per campaign member with their latest call outcome, summary, and captured answers. */
    results(campaignId: string, params?: {
        limit?: number;
        offset?: number;
    }): Promise<CampaignResultsResponse>;
    /** List a campaign's sweep-claim batches, paginated. */
    batches(campaignId: string, params?: ListCampaignBatchesParams): Promise<CampaignBatchListResponse>;
    /** List a campaign's follow-up jobs, paginated. */
    followups(campaignId: string, params?: ListCampaignFollowupsParams): Promise<CampaignFollowupListResponse>;
    /** Run the improve engine: detectors gate an LLM proposal writer, persisting new `campaign_suggestions`. */
    improve(campaignId: string): Promise<ImproveCampaignResponse>;
    /** List a campaign's improvement suggestions, paginated. */
    suggestions(campaignId: string, params?: ListCampaignSuggestionsParams): Promise<CampaignSuggestionListResponse>;
    /** Accept a suggestion: agent-editing suggestions create an agent-changes draft; campaign-policy suggestions patch the campaign. */
    acceptSuggestion(campaignId: string, suggestionId: string): Promise<{
        suggestion: CampaignSuggestion;
    }>;
    /** Dismiss a suggestion without applying it. */
    dismissSuggestion(campaignId: string, suggestionId: string): Promise<{
        suggestion: CampaignSuggestion;
    }>;
}

interface ListContactsParams {
    limit?: number;
    offset?: number;
}
interface ContactListResponse {
    contacts: Contact[];
    total: number;
    offset: number;
    limit: number;
}
interface CreateContactParams {
    phone?: string;
    email?: string;
    name?: string;
    timezone?: string;
    language?: string;
    tags?: string[];
    custom_fields?: Record<string, unknown>;
    consent?: Record<string, boolean>;
    source?: string;
}
interface CreateContactResponse {
    contact: Contact;
    deduped: boolean;
}
interface UpdateContactParams {
    phone?: string;
    email?: string | null;
    name?: string | null;
    timezone?: string | null;
    language?: string | null;
    tags?: string[];
    custom_fields?: Record<string, unknown>;
    consent?: Record<string, boolean>;
    source?: string | null;
}
interface ImportContactsParams {
    contacts?: Array<Record<string, unknown>>;
    csv?: string;
}
interface ImportContactsResponse {
    created: number;
    merged: number;
    invalid: Array<{
        row: number;
        reason: string;
    }>;
}
interface SetConsentParams {
    channel: 'voice' | 'sms' | 'whatsapp' | 'telegram';
    granted: boolean;
    source?: string;
    method?: string;
}
interface SetConsentResponse {
    contact_id: string;
    channel: string;
    consent: {
        granted: boolean;
        at: string;
        source: string;
        method: string;
    };
}
declare class ContactsResource {
    private client;
    constructor(client: RymiClient);
    /** List tenant-level contacts, paginated. */
    list(params?: ListContactsParams): Promise<ContactListResponse>;
    /**
     * Create a tenant-level contact. If a contact with the same
     * (tenant, phone) already exists, the existing row is returned instead
     * of creating a duplicate — check `deduped` in the response.
     */
    create(data: CreateContactParams): Promise<CreateContactResponse>;
    /** Retrieve a single tenant-scoped contact by id. */
    get(contactId: string): Promise<{
        contact: Contact;
    }>;
    /** Update an existing tenant-scoped contact. Only provided fields change. */
    update(contactId: string, data: UpdateContactParams): Promise<{
        contact: Contact;
    }>;
    /** Delete a tenant-scoped contact. */
    delete(contactId: string): Promise<{
        status: 'deleted';
        id: string;
    }>;
    /**
     * Bulk import contacts from JSON rows or CSV text. Each row's phone is
     * normalized to E.164 and upserted on (tenant_id, phone); rows with
     * unparseable phones are skipped and reported in `invalid`.
     */
    import(data: ImportContactsParams): Promise<ImportContactsResponse>;
    /** Record a consent grant or revoke for one channel, with evidence. Also
     *  appends an immutable row to the consent_events proof log. */
    setConsent(contactId: string, data: SetConsentParams): Promise<SetConsentResponse>;
    /** Record voice consent by phone number with required evidence and audit log. */
    recordConsent(data: {
        phone: string;
        granted?: boolean;
        source: string;
        method?: string;
        consent_text: string;
        captured_at?: string;
        name?: string;
    }): Promise<{
        contact_id: string;
        phone: string;
        channel: 'voice';
        consent: Record<string, unknown>;
    }>;
}

interface AttestParams {
    kind: 'dnc_external_scrub' | 'ai_disclosure';
    note?: string;
}
interface Attestation {
    id: string;
    tenant_id: string;
    kind: string;
    attested_by: string | null;
    note: string | null;
    created_at: string;
}
interface AttestResponse {
    attestation: Attestation;
}
interface ListAttestationsResponse {
    attestations: Attestation[];
}
interface CallingRules {
    /** Callee-local hours; null = any hour. */
    calling_hours: {
        start_hour: number;
        end_hour: number;
    } | null;
    dnc_check: boolean;
    require_voice_consent: boolean;
    /** Recording notice default for new agents. */
    recording_notice: boolean;
    /** null = every supported country. */
    destination_countries: string[] | null;
    apply_to_single_calls: boolean;
}
interface ComplianceSettings {
    operating_country: string | null;
    configured: boolean;
    inherited_from: string | null;
    rules: CallingRules;
    edited: Array<keyof CallingRules>;
    presets: Record<string, CallingRules>;
}
declare class ComplianceResource {
    private client;
    constructor(client: RymiClient);
    /** Record a compliance attestation (append-only). Campaign launch blockers
     *  in `attested` mode read the most recent one of the matching `kind`. */
    attest(data: AttestParams): Promise<AttestResponse>;
    /** List the tenant's 50 most recent compliance attestations, newest first. */
    listAttestations(): Promise<ListAttestationsResponse>;
    /** The workspace's compliance settings, with every country preset. */
    getSettings(): Promise<ComplianceSettings>;
    /** Choosing operating_country fills every setting you haven't edited from its preset. */
    updateSettings(data: {
        operating_country?: string | null;
        rules?: Partial<CallingRules>;
    }): Promise<ComplianceSettings>;
    /** What choosing a country would change, before saving. */
    previewSettings(country: string): Promise<{
        country: string;
        changes: Array<{
            key: keyof CallingRules;
            from: unknown;
            to: unknown;
        }>;
    }>;
}

type BugSeverity = 'low' | 'medium' | 'high' | 'critical';
type BugArea = 'agents' | 'calls' | 'voice_quality' | 'campaigns' | 'telephony' | 'billing' | 'mcp' | 'api_sdk' | 'studio' | 'other';
type BugStatus = 'pending_review' | 'approved' | 'rejected' | 'in_progress' | 'fixed' | 'duplicate';
interface CreateBugReportParams {
    /** 3 to 200 characters. */
    title: string;
    /** What went wrong, 10 to 5000 characters. */
    description: string;
    /** How to make it happen again. */
    steps?: string;
    expected?: string;
    actual?: string;
    /** Default `medium`. */
    severity?: BugSeverity;
    /** Default `other`. */
    area?: BugArea;
    /** A call in this workspace that shows the bug. */
    call_id?: string;
    /** An agent in this workspace the bug is about. */
    agent_id?: string;
    /** Where the report came from. Default `api`. */
    source?: 'mcp' | 'api' | 'studio';
}
interface BugReport {
    id: string;
    title: string;
    description: string;
    steps: string | null;
    expected: string | null;
    actual: string | null;
    severity: BugSeverity;
    area: BugArea;
    call_id: string | null;
    agent_id: string | null;
    source: 'mcp' | 'api' | 'studio';
    /** Starts at `pending_review`; Rymi reviews every report before work starts. */
    status: BugStatus;
    /** Set when `status` is `duplicate`. */
    duplicate_of: string | null;
    /** A link to the fix once one exists. */
    fix_ref: string | null;
    created_at: string;
    updated_at: string;
}
interface ListBugReportsParams {
    limit?: number;
    offset?: number;
    status?: BugStatus;
}
interface BugReportListResponse {
    bug_reports: BugReport[];
    total: number;
    limit: number;
    offset: number;
}
declare class BugReportsResource {
    private client;
    constructor(client: RymiClient);
    /** Report a bug. It is queued as `pending_review` for Rymi to look at. */
    create(params: CreateBugReportParams): Promise<{
        bug_report: BugReport;
    }>;
    /** List this workspace's bug reports, newest first. */
    list(params?: ListBugReportsParams): Promise<BugReportListResponse>;
    /** One bug report, with its review status. */
    retrieve(bugReportId: string): Promise<{
        bug_report: BugReport;
    }>;
}

/** A stored API-tool secret. Values are write-only — never returned. */
interface ToolSecretRecord {
    name: string;
    /** The only host this secret is ever sent to. */
    host: string | null;
}
/**
 * Tenant secrets referenced from call_webhook headers as `{{secrets.NAME}}`.
 * Each secret is pinned to one host and only interpolated into requests to it.
 */
declare class ToolSecretsResource {
    private client;
    constructor(client: RymiClient);
    list(): Promise<{
        data: ToolSecretRecord[];
    }>;
    /** Create or replace. `name` is UPPER_SNAKE_CASE; `host` is a public hostname. */
    set(name: string, data: {
        value: string;
        host: string;
    }): Promise<{
        data: {
            name: string;
        };
    }>;
    delete(name: string): Promise<{
        data: {
            name: string;
        };
    }>;
}

interface Workspace {
    id: string;
    name: string;
    /** Effective workspace role. Null for a Billing member with no workspace role. */
    role: 'admin' | 'editor' | 'client' | 'viewer' | null;
    /** The agency, for a client workspace. */
    parent_id: string | null;
    account_id?: string | null;
    account_name?: string | null;
    account_role?: 'owner' | 'admin' | 'billing' | null;
    operating_country: string | null;
    /** Client workspaces only; absent for the client role. */
    spend_cap_cents_monthly?: number | null;
    current?: boolean;
}
interface CreateWorkspaceParams {
    name: string;
    /** ISO-3166 alpha-2, e.g. "IN". */
    operating_country?: string | null;
    /** The account to create it in. Defaults to the current workspace's account. You must be its Owner or Admin. */
    account?: string;
    /** An agency workspace you run: makes this a client workspace that the agency pays for. */
    parent?: string;
}
interface UpdateWorkspaceParams {
    name?: string;
    operating_country?: string | null;
    /** Client workspaces only. Credits per calendar month (1 credit = $0.01); null removes the cap. */
    spend_cap_cents_monthly?: number | null;
}
interface WorkspaceUsage {
    workspace_id: string;
    /** YYYY-MM, UTC. */
    month: string;
    calls: number;
    minutes: number;
    /** Left out for the client role. */
    credits?: number;
}
interface WorkspaceMember {
    user_id: string;
    email: string | null;
    role: 'admin' | 'editor' | 'client' | 'viewer';
}
declare class WorkspacesResource {
    private client;
    constructor(client: RymiClient);
    list(): Promise<{
        workspaces: Workspace[];
    }>;
    create(data: CreateWorkspaceParams): Promise<{
        workspace: Workspace;
    }>;
    update(id: string, data: UpdateWorkspaceParams): Promise<{
        ok: true;
    }>;
    /** Calls, minutes and credits for one month (default: this month, UTC). */
    /** Deletes an empty workspace (no agents, numbers, calls, campaigns or client workspaces). Owner only; never your first workspace. */
    delete(id: string): Promise<{
        ok: true;
    }>;
    usage(id: string, params?: {
        month?: string;
    }): Promise<WorkspaceUsage>;
    listMembers(id: string): Promise<{
        members: WorkspaceMember[];
    }>;
    /** Someone without a Rymi account gets an invite email. Role is admin, editor, client, or viewer. */
    addMember(id: string, data: {
        email: string;
        role?: 'admin' | 'editor' | 'client' | 'viewer';
    }): Promise<{
        member: WorkspaceMember;
    }>;
    removeMember(id: string, userId: string): Promise<{
        ok: true;
    }>;
}

type AccountRole = 'owner' | 'admin' | 'billing';
interface Account {
    id: string;
    name: string;
    role: AccountRole | null;
}
interface AccountMember {
    user_id: string;
    email: string | null;
    role: AccountRole;
}
interface AccountWorkspace {
    id: string;
    name: string;
    calls: number;
    minutes: number;
    credits: number;
    spend_cap_cents_monthly: number | null;
}
declare class AccountMembersResource {
    private client;
    constructor(client: RymiClient);
    list(id: string): Promise<{
        members: AccountMember[];
    }>;
    add(id: string, data: {
        email: string;
        role: AccountRole;
    }): Promise<{
        member: AccountMember;
    }>;
    /** The answer carries no email. */
    update(id: string, userId: string, data: {
        role: AccountRole;
    }): Promise<{
        member: Pick<AccountMember, 'user_id' | 'role'>;
    }>;
    remove(id: string, userId: string): Promise<{
        ok: true;
    }>;
}
declare class AccountsResource {
    private client;
    members: AccountMembersResource;
    constructor(client: RymiClient);
    list(): Promise<{
        accounts: Account[];
    }>;
    get(id: string): Promise<{
        account: Account;
    }>;
    update(id: string, data: {
        name: string;
    }): Promise<{
        ok: true;
    }>;
    workspaces(id: string): Promise<{
        workspaces: AccountWorkspace[];
    }>;
}

/**
 * Confirm a shared-test-line destination. This never touches login: a confirmed
 * number only lets Rymi's test lines ring it, and it is not consent to future calls.
 *
 * Two methods. `start` returns a WhatsApp link: the phone confirms by sending
 * `message_text`. `requestCode` sends a code to the phone: a person types it at
 * `entry_url` while signed in to Studio. No secret key can submit a code.
 */
interface PhoneConfirmationStart {
    confirmed: boolean;
    phone: string;
    wa_url?: string;
    message_text?: string;
    expires_in?: number;
    otp_template?: boolean;
    turnstile_site_key?: string;
}
interface PhoneConfirmationCodeRequest {
    sent: boolean;
    confirmed: boolean;
    phone: string;
    phone_masked?: string;
    channel?: 'whatsapp';
    expires_in?: number;
    resend_after?: number;
    max_attempts?: number;
    entry_url?: string;
}
interface PhoneConfirmationPendingCode {
    status: 'awaiting_entry';
    channel: 'whatsapp';
    expires_in: number;
    attempts_left: number;
    resend_after: number;
    entry_url: string;
}
interface PhoneConfirmationStatus {
    confirmed: boolean;
    /** Present while a code is waiting to be entered. */
    code?: PhoneConfirmationPendingCode;
}
declare class PhoneConfirmationResource {
    private client;
    constructor(client: RymiClient);
    /** Open a WhatsApp confirmation for `phone`, or report that it is already confirmed. */
    start(data: {
        phone: string;
    }): Promise<PhoneConfirmationStart>;
    /** Send a code to `phone` on WhatsApp. Secret keys only. The code is never returned. */
    requestCode(data: {
        phone: string;
    }): Promise<PhoneConfirmationCodeRequest>;
    /** Whether this account has confirmed `phone` for shared test lines, and any code still waiting. */
    status(phone: string): Promise<PhoneConfirmationStatus>;
}

declare class Rymi {
    private client;
    private options?;
    agents: AgentsResource;
    calls: CallsResource;
    dnc: DncResource;
    numbers: NumbersResource;
    webhooks: WebhooksResource;
    keys: KeysResource;
    telephony: TelephonyResource;
    billing: BillingResource;
    templates: TemplatesResource;
    campaigns: CampaignsResource;
    contacts: ContactsResource;
    compliance: ComplianceResource;
    bugReports: BugReportsResource;
    toolSecrets: ToolSecretsResource;
    workspaces: WorkspacesResource;
    accounts: AccountsResource;
    phoneConfirmation: PhoneConfirmationResource;
    constructor(options?: ClientOptions);
    /** The same client acting in another workspace: `rymi.withWorkspace(id).calls.create(…)`. */
    withWorkspace(workspace: string): Rymi;
}

export { type Account, type AccountMember, type AccountRole, type AccountWorkspace, AccountsResource, type AddCampaignMembersParams, type AddKnowledgeSourceParams, type AgentCallListResponse, type AgentChange, type AgentKnowledgeSource, type AgentListResponse, type AgentShareLink, type AgentShareLinkSettings, type AgentTaskCallParams, type AgentTaskCallResponse, type AgentTaskCallReturnField, type AgentTemplateSummary, type AgentTest, type AgentTestRun, type AgentTests, AgentsResource, type ApplyChangesParams, type ApplyChangesResponse, type AttestParams, type AttestResponse, type Attestation, type BatchCallParams, BillingResource, type BugArea, type BugReport, type BugReportListResponse, BugReportsResource, type BugSeverity, type BugStatus, type CallListResponse, type CallRecord, type CallingRules, CallsResource, type CampaignAttemptListResponse, type CampaignBatch, type CampaignBatchListResponse, type CampaignFollowupJob, type CampaignFollowupListResponse, type CampaignIntake, type CampaignIntakeSettings, type CampaignListResponse, type CampaignMemberListResponse, type CampaignReportResponse, type CampaignResultRow, type CampaignResultsResponse, type CampaignRoute, type CampaignRouteListResponse, type CampaignSuggestion, type CampaignSuggestionListResponse, CampaignsResource, type ChangeEntry, type ClientOptions, ComplianceResource, type ComplianceSettings, type ConnectTelephonyParams, type ContactListResponse, ContactsResource, type CreateAgentParams, type CreateBugReportParams, type CreateCallParams, type CreateCallResponse, type CreateCampaignParams, type CreateCampaignRouteParams, type CreateContactParams, type CreateContactResponse, type CreatePublishableKeyParams, type CreateSecretKeyParams, type CreateWorkspaceParams, type CreatedSecretKey, type DncCheckResult, type DncEntry, type DncListResponse, DncResource, type EnrichCompanyParams, type EnrichCompanyResponse, type FanoutCallParams, type ImportCampaignMembersParams, type ImportCampaignMembersResponse, type ImportContactsParams, type ImportContactsResponse, type ImproveCampaignResponse, type KeySelf, KeysResource, type LaunchBlocker, type LaunchCampaignResponse, type ListAttestationsResponse, type ListBugReportsParams, type ListCallsParams, type ListCampaignAttemptsParams, type ListCampaignBatchesParams, type ListCampaignFollowupsParams, type ListCampaignMembersParams, type ListCampaignRoutesParams, type ListCampaignSuggestionsParams, type ListCampaignsParams, type ListContactsParams, type NumberRecord, NumbersResource, type PhoneConfirmationCodeRequest, type PhoneConfirmationPendingCode, PhoneConfirmationResource, type PhoneConfirmationStart, type PhoneConfirmationStatus, type PreviewStackParams, type PublishAgentResponse, type PublishValidationIssue, type PublishableKeyRecord, type ReplaceKnowledgeSourceParams, Rymi, RymiClient, RymiError, type SecretKeyKind, type SetConsentParams, type SetConsentResponse, type TelephonyProvider, TelephonyResource, TemplatesResource, type ToolSecretRecord, ToolSecretsResource, type UpdateAgentParams, type UpdateCampaignMemberParams, type UpdateCampaignParams, type UpdateCampaignRouteParams, type UpdateContactParams, type UpdatePublishableKeyParams, type UpdateWorkspaceParams, type UsageSummary, type ValidatePublishParams, type WebhookProvisionResult, type WebhookRecord, WebhooksResource, type Workspace, type WorkspaceMember, type WorkspaceUsage, WorkspacesResource, apiErrorBody, Rymi as default };
