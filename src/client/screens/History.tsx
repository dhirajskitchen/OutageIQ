import React from 'react'
import { api } from '../api'
import { Card, Freshness, LoadState, Stat, Table, duration, show, time, useData } from '../ui'

export default function History({ open }: { open: (id: string) => void }) {
    const data = useData<any>(api.history, 'history')
    const rows: any[] = data.data?.outages || []

    return (
        <>
            <div className="page-head">
                <div>
                    <h2>Outage History &amp; MTTR</h2>
                    <p className="muted">Resolved outages and restoration time, from records</p>
                </div>
                <Freshness data={data} />
            </div>
            <LoadState data={data} />
            {data.data && (
                <>
                    <div className="stats">
                        <Stat name="Mean time to restore" value={duration(data.data.mttr.minutes)} />
                        <Stat name="Resolved outages measured" value={data.data.mttr.count} />
                    </div>
                    <Card title="Resolved outages (latest 100)">
                        <Table
                            empty="No resolved outages yet."
                            head={['Outage', 'Region', 'Cause', 'Started', 'Restored', 'Duration', '']}
                        >
                            {rows.map((row) => (
                                <tr key={row.outage_sys_id}>
                                    <td>{show(row.outage_number)}</td>
                                    <td>{show(row.region)}</td>
                                    <td>{show(row.cause)}</td>
                                    <td>{time(row.start_time)}</td>
                                    <td>{time(row.actual_restore_time)}</td>
                                    <td>{duration(row.duration_minutes)}</td>
                                    <td>
                                        {row.historical ? (
                                            <span className="muted small">Representative history</span>
                                        ) : (
                                            <button type="button" className="secondary" onClick={() => open(row.outage_sys_id)}>
                                                Open
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </Table>
                    </Card>
                </>
            )}
        </>
    )
}
