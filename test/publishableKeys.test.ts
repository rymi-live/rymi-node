import { describe, expect, it, vi } from 'vitest';
import { Rymi } from '../src/index';

const ok = (body: unknown) => ({
    ok: true,
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => body,
});

describe('publishable keys', () => {
    it('sets and changes the websites a key works on', async () => {
        global.fetch = vi.fn().mockResolvedValue(ok({}));
        const rymi = new Rymi({ apiKey: 'rymi_x' });
        await rymi.keys.createPublishable({ agent_id: 'ag1', label: 'Site', allowed_origins: ['https://example.com'] });
        await rymi.keys.updatePublishable('k1', { allowed_origins: ['http://localhost:*'] });
        const calls = (global.fetch as any).mock.calls.map((c: any[]) => [c[0], c[1].method, JSON.parse(c[1].body)]);
        expect(calls).toEqual([
            ['https://api.rymi.live/v1/keys/publishable', 'POST', { agent_id: 'ag1', label: 'Site', allowed_origins: ['https://example.com'] }],
            ['https://api.rymi.live/v1/keys/publishable/k1', 'PATCH', { allowed_origins: ['http://localhost:*'] }],
        ]);
    });
});
