import React, { useState } from 'react'
import type { TabProps } from '../screens/Workspace'
import SiteMap from '../SiteMap'
import { Button, Card, Notice, Pill, Stat, Table, label, show, time } from '../ui'

export default function Impact({ data, perms, busy, act }: TabProps) {
    const [openSite, setOpenSite] = useState('')
    const impact = data.impact
    const detail = data.impact_detail

    if (!impact?.success || !detail) {
        return <Notice tone="critical">{impact?.message || 'Impact calculation is unavailable for this outage.'}</Notice>
    }

    return (
        <>
            <div className="stats">
                <Stat name="Affected sites" value={impact.site_count} />
                <Stat name="Cells" value={impact.cell_count} />
                <Stat name="Enterprise customers" value={impact.customer_count} />
                <Stat name="Subscribers" value={impact.subscriber_count.toLocaleString('en-IN')} />
                <Stat name="Critical services" value={detail.critical_services.length} note={detail.critical_services.join(', ')} />
            </div>

            <Card title="Outage location">
                <SiteMap sites={data.site_map || []} />
            </Card>

            <Card title="Dependency path">
                <div className="chain">
                    {detail.chain.map((node: any) => (
                        <React.Fragment key={node.element_id}>
                            <div className={`node ${node.role}`}>
                                <strong>{node.name}</strong>
                                <span className="small muted">
                                    {node.element_id} · {node.type}
                                </span>
                                <span className="small">{node.role === 'root' ? '▲ Failed root' : 'Upstream'}</span>
                            </div>
                            <span className="arrow" aria-hidden="true">
                                →
                            </span>
                        </React.Fragment>
                    ))}
                    <div className="node-stack">
                        {detail.downstream.map((node: any) => (
                            <div key={node.element_id} className="node affected">
                                <strong>{node.name}</strong>
                                <span className="small muted">
                                    {node.element_id}
                                    {node.site ? ` · ${node.site}` : ''}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            <Card title="Affected sites">
                <div className="grid">
                    {detail.sites.map((site: any) => (
                        <div key={site.site_code} className="tile">
                            <button
                                type="button"
                                className="tile-head"
                                aria-expanded={openSite === site.site_code}
                                onClick={() => setOpenSite(openSite === site.site_code ? '' : site.site_code)}
                            >
                                <strong>{site.name}</strong>
                                <span className="small muted">{site.site_code}</span>
                                <span className="small">
                                    {site.cells.length} cells · {site.subscribers.toLocaleString('en-IN')} subscribers{' '}
                                    {openSite === site.site_code ? '▴' : '▾'}
                                </span>
                            </button>
                            {openSite === site.site_code && (
                                <ul className="small">
                                    {site.cells.map((c: any) => (
                                        <li key={c.cell_id}>
                                            {c.cell_id} · {c.technology} · {c.subscribers.toLocaleString('en-IN')}
                                        </li>
                                    ))}
                                    {site.services.map((s: any) => (
                                        <li key={s.name}>
                                            {s.name} ({label(s.criticality)}){s.customer ? ` — ${s.customer}` : ''}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            </Card>

            <Card title="Enterprise customers and circuits">
                <Table empty="No enterprise customers are affected." head={['Customer', 'Tier', 'Circuits', 'Services']}>
                    {detail.customers.map((c: any) => (
                        <tr key={c.sys_id}>
                            <td>{c.name}</td>
                            <td>{label(c.tier)}</td>
                            <td>{show(c.circuits.join(', '))}</td>
                            <td>{show(c.services.join(', '))}</td>
                        </tr>
                    ))}
                </Table>
            </Card>

            <Card
                title="SLA exposure"
                actions={
                    <Button
                        onClick={() => act('assess')}
                        busy={busy}
                        why={(!perms.noc && 'NOC role required') || (data.outage.status === 'resolved' && 'Outage resolved')}
                    >
                        Recalculate priority &amp; SLA
                    </Button>
                }
            >
                {!data.etr.available && data.outage.status !== 'resolved' && (
                    <p className="muted">Projected risk is unavailable until an ETR is estimated.</p>
                )}
                <div className="grid">
                    {data.sla_view.map((s: any) => (
                        <div key={s.customer} className="tile pad">
                            <div className="row between">
                                <strong>{s.customer}</strong>
                                {s.breach === true ? (
                                    <Pill tone="critical">Breached</Pill>
                                ) : s.breach === false ? (
                                    <Pill tone="good">Met</Pill>
                                ) : s.at_risk === true ? (
                                    <Pill tone="warning">At risk</Pill>
                                ) : s.at_risk === false ? (
                                    <Pill tone="good">Within target</Pill>
                                ) : (
                                    <Pill>Not assessed</Pill>
                                )}
                            </div>
                            <div className="small muted">
                                {label(s.tier)} · target {show(s.target_hours)} h · {show(s.credit_rate_percent)}% per started hour, cap{' '}
                                {show(s.credit_cap_percent)}%
                            </div>
                            <div className="small">
                                Projected: {s.projected_duration == null ? 'unavailable' : `${s.projected_duration.toFixed(2)} h`}
                                <br />
                                Actual: {s.actual_duration == null ? 'not restored' : `${s.actual_duration.toFixed(2)} h`}
                                <br />
                                Service credit:{' '}
                                {s.credit_amount == null ? 'not final' : `₹${s.credit_amount.toLocaleString('en-IN')}`}
                            </div>
                            {s.calculated_at && <div className="small muted">Calculated {time(s.calculated_at)}</div>}
                        </div>
                    ))}
                </div>
            </Card>
        </>
    )
}
