import { RymiClient } from '../client';

export type TelephonyProvider = 'plivo' | 'twilio' | 'vonage' | 'telnyx';

export interface ConnectTelephonyParams {
    provider: TelephonyProvider;
    auth_id?: string;
    auth_token?: string;
    api_key?: string;
    api_secret?: string;
    signature_secret?: string;
    /** Telnyx Ed25519 webhook signing secret (optional). */
    auth_secret?: string;
}

export class TelephonyResource {
    constructor(private client: RymiClient) {}

    public async connect(data: ConnectTelephonyParams): Promise<{ status: 'connected'; provider: TelephonyProvider; account_name: string; message: string }> {
        return this.client.post('/telephony/connect', data);
    }

    public async disconnect(): Promise<{ status: 'disconnected'; message: string }> {
        return this.client.post('/telephony/disconnect');
    }

    public async status(): Promise<{ connected: boolean; provider: TelephonyProvider | null; account_name: string | null; account_country: string | null }> {
        return this.client.get('/telephony/status');
    }

    public async numbers(): Promise<{ numbers: any[] }> {
        return this.client.get('/telephony/numbers');
    }

    public async line(): Promise<{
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
        available: { IN: boolean; US: boolean };
    }> {
        return this.client.get('/telephony/line');
    }

    public async requestLine(params: {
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
    }> {
        return this.client.post('/telephony/line/request', params);
    }

    public async acceptLineTerms(): Promise<{
        ok: boolean;
        line_id: string;
        terms_version: string;
        terms_url: string;
    }> {
        return this.client.post('/telephony/line/accept-terms', {});
    }

    public async submitLineKyc(params: {
        fields?: Record<string, string>;
        document?: { filename: string; mime_type: string; content_base64: string; document_type_id?: string };
        submit?: boolean;
    }): Promise<{
        ok: boolean;
        line_id: string;
        kyc_status: string;
        kyc_missing: string[];
        submitted: boolean;
    }> {
        return this.client.post('/telephony/line/kyc', params);
    }

    /**
     * Buy the line's number, attach it to a published agent and charge the first
     * month from credits. India lines with KYC still in review answer
     * `{ waiting_for_kyc: true }` and activate once verification is approved.
     */
    public async activateLine(params: {
        agent_id: string;
    }): Promise<
        | { ok: true; phone_number: string; charged_credits: number }
        | { waiting_for_kyc: true }
    > {
        return this.client.post('/telephony/line/activate', params);
    }

    /**
     * Release the line's number back to the carrier and stop its monthly rental.
     * Final: the same number can't be recovered. A line still setting up is cancelled.
     */
    public async releaseLine(): Promise<{ ok: true; released_number: string | null }> {
        return this.client.post('/telephony/line/release', {});
    }
}
