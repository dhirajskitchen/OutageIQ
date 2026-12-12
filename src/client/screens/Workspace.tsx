import React, { useState } from 'react'
import { api } from '../api'
import { Freshness, LoadState, Notice, Pill, Priority, label, show, statusTone, time, useData } from '../ui'
import Alarms from '../tabs/Alarms'
import Impact from '../tabs/Impact'
import Analysis from '../tabs/Analysis'
import Decision from '../tabs/Decision'
import Execution from '../tabs/Execution'

export type Run = (work: () => Promise<any>) => Promise<void>

export type TabProps = { data: any; perms: any; busy: boolean; run: Run; act: (name: string, body?: object) => Promise<void> }

const TABS = [
    { id: 'alarms', name: 'Incident & Alarms', View: Alarms },
    { id: 'impact', name: 'Blast Radius & Impact', View: Impact },
    { id: 'analysis', name: 'AI Analysis & ETR', View: Analysis },
    { id: 'decision', name: 'Recovery Decision', View: Decision },
    { id: 'execution', name: 'Approval & Verification', View: Execution },
]

const STAGES = [
    ['detected', 'Detected'],
    ['investigating', 'Investigating'],
    ['pending_approval', 'Pending approval'],
    ['approved', 'Approved'],
    ['recovery_in_progress', 'In recovery'],
    ['pending_verification', 'Pending verification'],
    ['resolved', 'Resolved'],
]

function Stepper({ status }: { status: string }) {
    const rejected = status === 'rejected'
    const current = STAGES.findIndex(([id]) => id === (rejected ? 'approved' : status))
    return (
        <ol className="stepper" aria-label="Workflow progress">
            {STAGES.map(([id, name], i) => {
                const state =
                    i < current || (status === 'resolved' && i === current)
                        ? 'done'
                        : i === current
                          ? rejected
                              ? 'rejected'
                              : 'current'
                          : ''
                return (
                    <li key={id} className={state} aria-current={i === current ? 'step' : undefined}>
                        <span className="step-dot">{state === 'done' ? '✓' : state === 'rejected' ? '✕' : i + 1}</span>
                        {rejected && id === 'approved' ? 'Rejected' : name}
                    </li>
                )
            })}
        </ol>
    )
}

export default function Workspace({
    outageId,
    tab,
    perms,
    go,
}: {
    outageId: string
    tab: string
    perms: any
    go: (tab: string) => void
}) {
    const data = useData<any>(() => api.workspace(outageId), outageId)
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState<{ tone: any; text: string } | null>(null)

    const run: Run = async (work) => {
        setBusy(true)
        setMessage(null)
        try {
            const result = await work()
            const warnings: string[] = result?.warnings || []
            setMessage({
                tone: warnings.length ? 'warning' : 'good',
                text: [result?.message || 'Saved.', ...warnings].join(' '),
            })
        } catch (error: any) {
            setMessage({ tone: 'critical', text: error.message })
        } finally {
            await data.refresh()
            setBusy(false)
        }
    }

    const d = data.data
    if (!d) return <LoadState data={data} />

    // Field engineers and care agents only get the execution/care view.
    const tabs = d.limited ? TABS.filter((t) => t.id === 'execution') : TABS
    const active = tabs.find((t) => t.id === tab) || tabs[0]
    const View = active.View
    const act = (name: string, body?: object) => run(() => api.action(outageId, name, body))

    return (
        <>
            <div className="context">
                <div className="banner">
                    <div>
                        <div className="row">
                            <h2>
                                {d.incident?.number ? `${d.incident.number} · ` : ''}
                                {show(d.outage.outage_number)} · {show(d.outage.cause)}
                            </h2>
                            <Priority value={d.priority.value} />
                            <Pill tone={statusTone(d.outage.status)}>{label(d.outage.status)}</Pill>
                        </div>
                        <p className="muted">
                            Root: {show(d.outage.root_element)} · Start {time(d.outage.start_time)} · ETR{' '}
                            {d.etr.available ? `${time(d.etr.point)} (${time(d.etr.lower)} – ${time(d.etr.upper)})` : 'not yet estimated'}
                            {' · '}Record updated {time(d.outage.updated_on)}
                        </p>
                    </div>
                    <div className="row">
                        <Freshness data={data} />
                        {d.incident && (
                            <a href={`/incident.do?sys_id=${d.incident.sys_id}`} target="_blank" rel="noreferrer">
                                Open Incident ↗
                            </a>
                        )}
                    </div>
                </div>
                <Stepper status={d.outage.status} />
                <nav className="tabs">
                    {tabs.map((t) => (
                        <button
                            type="button"
                            key={t.id}
                            className={t.id === active.id ? 'active' : ''}
                            aria-current={t.id === active.id ? 'page' : undefined}
                            onClick={() => go(t.id)}
                        >
                            {t.name}
                        </button>
                    ))}
                </nav>
            </div>
            <LoadState data={data} />
            {message && <Notice tone={message.tone}>{message.text}</Notice>}
            <View data={d} perms={perms} busy={busy} run={run} act={act} />
        </>
    )
}
