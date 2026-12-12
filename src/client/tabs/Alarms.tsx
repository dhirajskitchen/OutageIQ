import React from 'react'
import type { TabProps } from '../screens/Workspace'
import { Button, Card, Pill, Table, label, show, time } from '../ui'

export default function Alarms({ data, perms, busy, act }: TabProps) {
    const events: any[] = data.correlation.events
    const correlated = events.filter((e) => e.state !== 'new').length

    return (
        <>
            <Card
                title="Correlation result"
                actions={
                    data.outage.status === 'detected' && (
                        <Button onClick={() => act('investigate')} busy={busy} why={!perms.noc && 'NOC role required'}>
                            Start investigation
                        </Button>
                    )
                }
            >
                <p className="headline">
                    {events.length === 0
                        ? 'No alarms are linked to this outage.'
                        : correlated === events.length
                          ? `${events.length} alarms → 1 incident (${show(data.incident?.number)})`
                          : `${events.length} alarms · ${correlated} correlated`}
                </p>
                <p className="muted">Correlation key: {show(data.outage.correlation_key)}</p>
            </Card>
            <Card title="Original alarm evidence">
                <Table empty="No alarms to show." head={['Event ID', 'Source element', 'Alarm type', 'Severity', 'Time', 'Linked state']}>
                    {events.map((e) => (
                        <tr key={e.sys_id}>
                            <td>{show(e.event_id)}</td>
                            <td>{show(e.source_element)}</td>
                            <td>{label(e.alarm_type)}</td>
                            <td>
                                <Pill tone={e.severity === 'critical' ? 'critical' : e.severity === 'major' ? 'warning' : 'neutral'}>
                                    {label(e.severity)}
                                </Pill>
                            </td>
                            <td>{time(e.event_time)}</td>
                            <td>
                                <Pill tone={e.state === 'cleared' ? 'good' : 'info'}>{label(e.state)}</Pill>
                            </td>
                        </tr>
                    ))}
                </Table>
            </Card>
        </>
    )
}
