import React, { useState } from 'react'
import type { TabProps } from '../screens/Workspace'
import { Button, Card, Facts, Notice, label, show, time, toDate, toServerTime } from '../ui'

// The stored AI summary may be plain text or the Incident Analyst JSON contract.
function parseSummary(value: string) {
    try {
        const parsed = JSON.parse(value)
        return typeof parsed === 'object' && parsed ? parsed : { summary: value }
    } catch {
        return { summary: value }
    }
}

const SECTIONS: [string, string[]][] = [
    ['Root-cause hypothesis', ['root_cause_hypothesis', 'cause_hypothesis']],
    ['Key evidence', ['evidence_items', 'evidence']],
    ['Business impact', ['business_impact']],
    ['SLA concerns', ['sla_concerns', 'SLA_concerns']],
    ['Missing evidence', ['missing_evidence']],
    ['AI confidence', ['confidence']],
]

const text = (value: any): React.ReactNode =>
    Array.isArray(value) ? (
        <ul>
            {value.map((v, i) => (
                <li key={i}>{typeof v === 'object' ? Object.values(v).join(' — ') : String(v)}</li>
            ))}
        </ul>
    ) : (
        <p>{typeof value === 'object' ? Object.values(value).join(' — ') : String(value)}</p>
    )

export default function Analysis({ data, perms, busy, act, run }: TabProps) {
    const ai = data.ai_analysis
    const etr = data.etr
    const summary = parseSummary(ai.summary || '')
    const [fallback, setFallback] = useState('')
    const [confidence, setConfidence] = useState('')
    const [revised, setRevised] = useState('')
    const [spread, setSpread] = useState('')
    const [reason, setReason] = useState('')

    const locked = (!perms.noc && 'NOC role required') || (data.outage.status === 'resolved' && 'Outage resolved')
    const calculated = toDate(etr.calculated_at)
    const stale = calculated && data.outage.status !== 'resolved' && Date.now() - calculated.getTime() > 60 * 60 * 1000
    const blockers: any[] = data.recovery_tasks.filter((t: any) => t.task_state === 'blocked')

    return (
        <>
            <Card
                title="Incident analysis"
                actions={
                    <Button kind="secondary" busy={busy} onClick={() => run(async () => ({ message: 'Analysis reloaded.' }))}>
                        Reload analysis
                    </Button>
                }
            >
                {!ai.ai_generated && (
                    <Notice tone="warning">AI analysis is unavailable. This is a rule-based summary built from the records.</Notice>
                )}
                <p>{show(summary.summary)}</p>
                {SECTIONS.map(([name, keys]) => {
                    const value = keys.map((k) => summary[k]).find((v) => v !== undefined && v !== null && v !== '')
                    return value === undefined ? null : (
                        <div key={name}>
                            <h4>{name}</h4>
                            {text(value)}
                        </div>
                    )
                })}
                <p className="small muted">
                    Source: {ai.ai_generated ? 'stored Incident Analyst output' : 'rule-based fallback'} · loaded {time(data.generated_at)}
                </p>
            </Card>

            <Card title="Estimated time to restore">
                {stale && <Notice tone="warning">This estimate is more than an hour old.</Notice>}
                {etr.available ? (
                    <>
                        <div className="etr">
                            <span>
                                <small>Lower</small>
                                {time(etr.lower)}
                            </span>
                            <span className="point">
                                <small>Point estimate</small>
                                {time(etr.point)}
                            </span>
                            <span>
                                <small>Upper</small>
                                {time(etr.upper)}
                            </span>
                        </div>
                        <Facts
                            items={[
                                ['Confidence', etr.confidence == null ? '—' : `${etr.confidence} / 100`],
                                ['Comparable outages', show(etr.evidence_count)],
                                ['Method', label(etr.method)],
                                ['Calculated at', time(etr.calculated_at)],
                                ['Current blockers', blockers.length ? blockers.map((b) => b.number).join(', ') : 'None recorded'],
                            ]}
                        />
                        {(etr.evidence_count ?? 0) < 5 && (
                            <Notice tone="warning">Low evidence: fewer than five comparable historical outages.</Notice>
                        )}
                    </>
                ) : (
                    <p className="empty">No ETR has been estimated yet.</p>
                )}
            </Card>

            <div className="two">
                <Card title="Calculate from history">
                    <label>
                        Confidence (0–100)
                        <input type="number" min="0" max="100" value={confidence} onChange={(e) => setConfidence(e.target.value)} />
                    </label>
                    <label>
                        Fallback duration in minutes (used only with fewer than 5 comparables)
                        <input type="number" min="1" value={fallback} onChange={(e) => setFallback(e.target.value)} />
                    </label>
                    <Button
                        busy={busy}
                        why={locked || (!confidence && 'Enter a confidence value')}
                        onClick={() => act('calculate-etr', { confidence, fallback_minutes: fallback })}
                    >
                        Calculate ETR
                    </Button>
                </Card>
                <Card title="Revise from a field update">
                    <label>
                        New restoration time
                        <input type="datetime-local" value={revised} onChange={(e) => setRevised(e.target.value)} />
                    </label>
                    <label>
                        Uncertainty ± minutes
                        <input type="number" min="0" value={spread} onChange={(e) => setSpread(e.target.value)} />
                    </label>
                    <label>
                        Field update / blocker
                        <input type="text" maxLength={180} value={reason} onChange={(e) => setReason(e.target.value)} />
                    </label>
                    <Button
                        busy={busy}
                        why={locked || ((!revised || !reason.trim()) && 'Enter a time and reason')}
                        onClick={() => act('revise-etr', { etr: toServerTime(revised), spread_minutes: spread, reason })}
                    >
                        Revise ETR
                    </Button>
                </Card>
            </div>
        </>
    )
}
