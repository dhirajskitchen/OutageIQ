import React, { useState } from 'react'
import { api } from '../api'
import SiteMap from '../SiteMap'
import {
    Button, Card, Freshness, LoadState, Notice, Pill, Priority, Stat, Table,
    duration, label, show, statusTone, time, useData,
} from '../ui'

export default function CommandCentre({ perms, open }: { perms: any; open: (id: string, tab?: string) => void }) {
    const data = useData<any>(api.queue, 'queue')
    const [expanded, setExpanded] = useState('')
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState<{ tone: any; text: string } | null>(null)

    const simulate = async () => {
        setBusy(true)
        setMessage(null)
        try {
            const result = await api.simulate()
            if (result.resolved) {
                setMessage({
                    tone: 'warning',
                    text: 'The demo alarms already belong to a resolved outage. Reset the demo data to simulate again.',
                })
            } else {
                open(result.outage_sys_id, 'alarms')
            }
        } catch (error: any) {
            setMessage({ tone: 'critical', text: error.message })
        } finally {
            setBusy(false)
        }
    }

    const kpis = data.data?.kpis
    const rows: any[] = data.data?.incidents || []

    return (
        <>
            <div className="page-head">
                <div>
                    <h2>NOC Command Centre</h2>
                    <p className="muted">Active incident queue, ordered by priority, SLA risk and age</p>
                </div>
                <div className="row">
                    <Freshness data={data} />
                    <Button onClick={simulate} busy={busy} why={!perms.noc && 'NOC role required'}>
                        {busy ? 'Simulating…' : 'Simulate Fibre Cut'}
                    </Button>
                </div>
            </div>
            {message && <Notice tone={message.tone}>{message.text}</Notice>}
            <LoadState data={data} />
            {kpis && (
                <>
                    <div className="stats">
                        <Stat name="Open incidents" value={kpis.open} />
                        <Stat name="P1 incidents" value={kpis.p1} />
                        <Stat name="SLA-at-risk incidents" value={show(kpis.sla_at_risk)} />
                        <Stat
                            name="Mean time to restore"
                            value={duration(kpis.mttr.minutes)}
                            note={`${kpis.mttr.count} resolved outages`}
                        />
                    </div>
                    {data.data.map && (
                        <Card title="Outage heat map">
                            <SiteMap sites={data.data.map} open={open} />
                        </Card>
                    )}
                    <Card title="Incident queue">
                        <Table
                            empty="No open incidents."
                            head={['Priority', 'Incident', 'Root element', 'Sites', 'Customers / services', 'SLA state', 'Status', 'Created', '']}
                        >
                            {rows.map((row) => {
                                const reasons: any[] = Array.isArray(row.priority_reasons) ? row.priority_reasons : []
                                return (
                                    <React.Fragment key={row.outage_sys_id}>
                                        <tr>
                                            <td>
                                                <Priority value={row.priority} />
                                                {reasons.length > 0 && (
                                                    <button
                                                        type="button"
                                                        className="link"
                                                        aria-expanded={expanded === row.outage_sys_id}
                                                        onClick={() =>
                                                            setExpanded(expanded === row.outage_sys_id ? '' : row.outage_sys_id)
                                                        }
                                                    >
                                                        Why P{row.priority}?
                                                    </button>
                                                )}
                                            </td>
                                            <td>
                                                <strong>{show(row.incident_number)}</strong>
                                                <div className="muted small">
                                                    {show(row.outage_number)} · {show(row.cause)}
                                                </div>
                                            </td>
                                            <td>{show(row.root_element)}</td>
                                            <td>{show(row.site_count)}</td>
                                            <td>
                                                {show(row.customer_count)} / {show(row.service_count)}
                                            </td>
                                            <td>
                                                {row.sla_at_risk === true ? (
                                                    <Pill tone="critical">At risk</Pill>
                                                ) : row.sla_at_risk === false ? (
                                                    <Pill tone="good">Within SLA</Pill>
                                                ) : (
                                                    <Pill>Not assessed</Pill>
                                                )}
                                            </td>
                                            <td>
                                                <Pill tone={statusTone(row.status)}>{label(row.status)}</Pill>
                                            </td>
                                            <td>{time(row.start_time)}</td>
                                            <td>
                                                <button type="button" className="secondary" onClick={() => open(row.outage_sys_id)}>
                                                    Open
                                                </button>
                                            </td>
                                        </tr>
                                        {expanded === row.outage_sys_id && (
                                            <tr className="detail">
                                                <td colSpan={9}>
                                                    <div className="row">
                                                        {reasons.map((r, i) => (
                                                            <Pill key={i} tone="info">
                                                                {r.message || r.code}
                                                            </Pill>
                                                        ))}
                                                        <span className="muted small">Demo prototype priority policy</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                )
                            })}
                        </Table>
                    </Card>
                </>
            )}
        </>
    )
}
