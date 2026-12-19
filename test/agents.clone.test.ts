import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Rymi } from '../src/index';

global.fetch = vi.fn();

function mockJson(body: unknown) {
    (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => body,
    });
}

describe('AgentsResource clone', () => {
    beforeEach(() => vi.clearAllMocks());

    it('posts the target workspace', async () => {
        mockJson({ status: 'created', id: 'a2', workspace_id: 'w2' });
        const rymi = new Rymi({ apiKey: 'rymi_test' });
        const res = await rymi.agents.clone('a1', { workspaceId: 'w2' });
        expect(res.workspace_id).toBe('w2');
        expect(global.fetch).toHaveBeenCalledWith(
            'https://api.rymi.live/v1/agents/a1/clone',
            expect.objectContaining({ method: 'POST', body: JSON.stringify({ workspace_id: 'w2' }) }),
        );
    });

    it('posts an empty body with no options', async () => {
        mockJson({ status: 'created', id: 'a2', workspace_id: 'w1' });
        const rymi = new Rymi({ apiKey: 'rymi_test' });
        await rymi.agents.clone('a1');
        expect(global.fetch).toHaveBeenCalledWith(
            'https://api.rymi.live/v1/agents/a1/clone',
            expect.objectContaining({ method: 'POST', body: JSON.stringify({}) }),
        );
    });
});
