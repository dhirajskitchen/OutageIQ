import React from 'react'
import type { TabProps } from '../screens/Workspace'
import { Button, Card, Notice, Pill, label, show, time } from '../ui'

const FACTORS = [
    ['business', 'Business / SLA protection'],
    ['restoration', 'Service restoration'],
    ['confidence', 'Recovery confidence'],
    ['speed', 'Speed'],
]

export default function Decision({ data, perms, busy, act }: TabProps) {
    const recovery = data.recovery
    const options: any[] = recovery.options
    const approval = data.approval.state || 'not_requested'

    const locked =
        (!perms.noc && 'NOC role required') ||
        (data.outage.status === 'resolved' && 'Outage resolved') ||
        (approval === 'requested' && 'Approval is pending') ||
        (approval === 'approved' && 'Already approved')

    return (
        <>
            <Card
                title="Compare recovery options"
                actions={
                    <>
                        {options.length > 0 && (
                            <Button kind="secondary" busy={busy} why={locked} onClick={() => act('evaluate')}>
                                Evaluate &amp; rank
                            </Button>
                        )}
                        <Button busy={busy} why={locked || (!options.length && 'No options')} onClick={() => act('submit-approval')}>
                            Submit recommendation for approval
                        </Button>
                    </>
                }
            >
                <p className="muted">
                    Weights: {FACTORS.map(([key, name]) => `${name} ${data.weights[key]}%`).join(' · ')} · policy{' '}
                    {show(recovery.weights_version || 'v1')} · approval {label(approval)}
                </p>
                <p className="small muted">Selected option ID: {show(recovery.selected_option_sys_id)}</p>
                {options.length === 0 && (
                    <>
                        <p className="empty">No recovery options exist for this outage.</p>
                        <Button kind="secondary" busy={busy} why={locked} onClick={() => act('demo-options')}>
                            Create demo options A (dispatch) and B (reroute)
                        </Button>
                    </>
                )}
            </Card>

            <div className="grid wide">
                {options.map((o) => {
                    const selected = o.sys_id === recovery.selected_option_sys_id
                    return (
                        <section key={o.sys_id} className={`card ${selected ? 'selected' : ''}`}>
                            <header className="card-head">
                                <h3>
                                    Option {show(o.option_code)} · {label(o.option_type)}
                                </h3>
                                {selected ? (
                                    <Pill tone="good">{approval === 'approved' ? 'Approved' : 'Recommended'}</Pill>
                                ) : (
                                    <Pill tone={o.feasible === false ? 'critical' : 'neutral'}>{label(o.recommendation_state)}</Pill>
                                )}
                            </header>
                            <div className="score">
                                {show(o.total_score)}
                                <small> weighted score</small>
                            </div>
                            <p>
                                {o.feasible ? (
                                    <Pill tone="good">Feasible</Pill>
                                ) : (
                                    <Pill tone="critical">Infeasible: {show(o.infeasible_reason)}</Pill>
                                )}
                            </p>
                            <p className="small">
                                ETR {time(o.etr_lower)} – {time(o.etr_upper)}
                            </p>
                            {FACTORS.map(([key, name]) => (
                                <div key={key} className="factor">
                                    <div className="row between small">
                                        <span>
                                            {name} ({data.weights[key]}%)
                                        </span>
                                        <span>
                                            {show(o[`${key}_score`])} → {show(o.contributions[key])}
                                        </span>
                                    </div>
                                    <div className="bar">
                                        <div style={{ width: `${o[`${key}_score`] || 0}%` }} />
                                    </div>
                                </div>
                            ))}
                            <p className="small muted">{show(o.evidence)}</p>
                            <a
                                className="small"
                                href={`/x_snc_outageiq_recovery_option.do?sys_id=${o.sys_id}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Edit inputs on record ↗
                            </a>
                        </section>
                    )
                })}
            </div>

            <Card title="Why this recommendation">
                {recovery.decision_explanation ? (
                    <>
                        {String(recovery.decision_explanation).startsWith('Rule-based:') && (
                            <Notice tone="warning">Recovery Advisor text is unavailable; showing a rule-based explanation.</Notice>
                        )}
                        <p>{recovery.decision_explanation}</p>
                    </>
                ) : (
                    <p className="empty">Evaluate the options to produce an explanation.</p>
                )}
            </Card>
        </>
    )
}
