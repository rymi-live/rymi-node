import { afterEach, expect, it, vi } from 'vitest';
import { Rymi } from '../src/index';

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it('agents.test() starts a run and waits until it is finished', async () => {
    vi.useFakeTimers();
    const replies = [
        { run_id: 'r1', status: 'running', price_credits: 8 },
        { run_id: 'r1', status: 'running', results: [] },
        { run_id: 'r1', status: 'completed', passed: 3, failed: 1, results: [] },
    ];
    const calls: string[] = [];
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: any) => {
        calls.push(`${init.method ?? 'GET'} ${new URL(url).pathname}`);
        return { ok: true, headers: new Headers({ 'content-type': 'application/json' }), json: async () => replies.shift() };
    }));
    const done = new Rymi({ apiKey: 'rymi_test' }).agents.test('a1');
    await vi.runAllTimersAsync();
    expect(await done).toMatchObject({ status: 'completed', failed: 1 });
    expect(calls.map((c) => c.replace('/v1', ''))).toEqual(['POST /agents/a1/test', 'GET /agents/a1/test/r1', 'GET /agents/a1/test/r1']);
});
