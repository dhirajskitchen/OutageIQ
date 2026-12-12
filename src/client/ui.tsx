import React, { useCallback, useEffect, useRef, useState } from 'react'

// Server values are UTC "yyyy-MM-dd HH:mm:ss"; show them in the viewer's timezone.
export const toDate = (value?: string | null) => (value ? new Date(value.replace(' ', 'T') + 'Z') : null)

export const time = (value?: string | null) => {
    const date = toDate(value)
    return date
        ? date.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
        : '—'
}

// <input type="datetime-local"> value -> UTC string for the server
export const toServerTime = (local: string) =>
    local ? new Date(local).toISOString().slice(0, 19).replace('T', ' ') : ''

export const duration = (minutes?: number | null) =>
    minutes === null || minutes === undefined ? '—' : `${Math.floor(minutes / 60)} h ${Math.round(minutes % 60)} min`

export const show = (value: unknown) => (value === null || value === undefined || value === '' ? '—' : String(value))

export const label = (value?: string | null) =>
    value ? value.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase()) : '—'

export type Tone = 'critical' | 'warning' | 'good' | 'info' | 'neutral'

const ICON: Record<Tone, string> = { critical: '▲', warning: '◆', good: '✓', info: '●', neutral: '○' }

export const Pill = ({ tone = 'neutral', children }: { tone?: Tone; children: React.ReactNode }) => (
    <span className={`pill ${tone}`}>
        <span aria-hidden="true">{ICON[tone]}</span> {children}
    </span>
)

export const Priority = ({ value }: { value?: string | null }) => {
    const map: Record<string, [Tone, string]> = {
        '1': ['critical', 'P1 · Critical'],
        '2': ['warning', 'P2 · High'],
        '3': ['info', 'P3 · Normal'],
    }
    const [tone, text] = map[value || ''] || ['neutral', 'Priority not set']
    return <Pill tone={tone}>{text}</Pill>
}

export const statusTone = (status?: string): Tone =>
    status === 'resolved' ? 'good' : status === 'rejected' ? 'critical' : status === 'pending_approval' ? 'warning' : 'info'

export const Card = ({
    title,
    actions,
    children,
}: {
    title?: React.ReactNode
    actions?: React.ReactNode
    children: React.ReactNode
}) => (
    <section className="card">
        {(title || actions) && (
            <header className="card-head">
                <h3>{title}</h3>
                <div className="row">{actions}</div>
            </header>
        )}
        {children}
    </section>
)

export const Stat = ({ name, value, note }: { name: string; value: React.ReactNode; note?: string }) => (
    <div className="stat">
        <div className="stat-name">{name}</div>
        <div className="stat-value">{value}</div>
        {note && <div className="muted small">{note}</div>}
    </div>
)

export const Facts = ({ items }: { items: [string, React.ReactNode][] }) => (
    <dl className="facts">
        {items.map(([name, value]) => (
            <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
            </div>
        ))}
    </dl>
)

export const Table = ({ head, empty, children }: { head: string[]; empty: string; children: React.ReactNode }) =>
    React.Children.count(children) === 0 ? (
        <p className="empty">{empty}</p>
    ) : (
        <div className="table-wrap">
            <table>
                <thead>
                    <tr>
                        {head.map((h) => (
                            <th key={h}>{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>{children}</tbody>
            </table>
        </div>
    )

export const Notice = ({ tone, children }: { tone: Tone; children: React.ReactNode }) => (
    <div className={`notice ${tone}`} role={tone === 'critical' ? 'alert' : 'status'}>
        {children}
    </div>
)

// A button that explains why it is unavailable instead of being a dead control.
export const Button = ({
    onClick,
    children,
    why,
    busy,
    kind = 'primary',
}: {
    onClick: () => void
    children: React.ReactNode
    why?: string | false
    busy?: boolean
    kind?: 'primary' | 'secondary' | 'danger' | 'good'
}) => (
    <span className="button-wrap">
        <button type="button" className={kind} onClick={onClick} disabled={!!why || busy}>
            {children}
        </button>
        {why && <span className="why">{why}</span>}
    </span>
)

// Loads data, polls every 30 s and keeps the last good copy if a refresh fails.
export function useData<T>(load: () => Promise<T>, key: string) {
    const [state, setState] = useState<{ key: string; data?: T; error?: any; at?: Date; loading: boolean }>({
        key,
        loading: true,
    })
    const loader = useRef(load)
    loader.current = load
    const latest = useRef(0)

    const refresh = useCallback(async () => {
        const run = ++latest.current
        setState((s) => (s.key === key ? { ...s, loading: true } : { key, loading: true }))
        try {
            const data = await loader.current()
            if (run === latest.current) setState({ key, data, at: new Date(), loading: false })
        } catch (error) {
            if (run === latest.current) setState((s) => ({ ...s, error, loading: false }))
        }
    }, [key])

    useEffect(() => {
        void refresh()
        const timer = setInterval(refresh, 30000)
        return () => clearInterval(timer)
    }, [refresh])

    const current = state.key === key ? state : { key, loading: true, data: undefined, error: undefined, at: undefined }
    return { ...current, refresh }
}

export const Freshness = ({ data }: { data: { at?: Date; loading: boolean; error?: any; refresh: () => void } }) => (
    <div className="row small muted">
        <span>
            {data.at
                ? `Data as of ${data.at.toLocaleTimeString('en-IN', { hour12: false })}`
                : data.loading
                  ? 'Loading…'
                  : 'No data'}
        </span>
        <button type="button" className="secondary" onClick={data.refresh} disabled={data.loading}>
            {data.loading ? 'Refreshing…' : 'Refresh'}
        </button>
    </div>
)

export const LoadState = ({ data }: { data: { data?: unknown; error?: any; loading: boolean; at?: Date } }) => {
    if (data.error) {
        const denied = data.error.status === 401 || data.error.status === 403
        return (
            <Notice tone="critical">
                <strong>{denied ? 'Permission denied.' : data.data ? 'Stale data — refresh failed.' : 'Could not load.'}</strong>{' '}
                {data.error.message}
            </Notice>
        )
    }
    return !data.data && data.loading ? <p className="empty">Loading…</p> : null
}
