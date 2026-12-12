const BASE = '/api/x_snc_outageiq/workspace'
const TASKS = '/api/x_snc_outageiq/outageiq/task' // existing OutageIQ API

export class ApiError extends Error {
    status: number
    constructor(message: string, status: number) {
        super(message)
        this.status = status
    }
}

async function request(url: string, body?: unknown): Promise<any> {
    const response = await fetch(url, {
        method: body === undefined ? 'GET' : 'POST',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-UserToken': (window as any).g_ck,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
    })
    const json = await response.json().catch(() => null)
    const result = json?.result
    if (!response.ok || !result) {
        const message = result?.message || json?.error?.message || `Request failed (HTTP ${response.status})`
        throw new ApiError(message, response.status)
    }
    return result
}

export const api = {
    session: () => request(`${BASE}/session`),
    queue: () => request(`${BASE}/queue`),
    history: () => request(`${BASE}/history`),
    workspace: (id: string) => request(`${BASE}/outages/${id}`),
    simulate: () => request(`${BASE}/simulate`, {}),
    action: (id: string, name: string, body: object = {}) => request(`${BASE}/outages/${id}/${name}`, body),
    transitionTask: (taskId: string, toState: string) =>
        request(`${TASKS}/${taskId}/transition`, { to_state: toState }),
}
