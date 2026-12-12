import React, { useState } from 'react'
import { api } from '../api'
import type { TabProps } from '../screens/Workspace'
import { Button, Card, Facts, Notice, Pill, label, show, time, toServerTime } from '../ui'

// Same transitions as OutageTaskService, which enforces them server-side.
const NEXT: Record<string, [string, string][]> = {
    assigned: [['accepted', 'Accept task']],
    accepted: [['in_progress', 'Start work']],
    in_progress: [
        ['completed', 'Mark complete'],
        ['blocked', 'Report blocked'],
    ],
    blocked: [['in_progress', 'Resume work']],
}

function Task({ task, canWork, busy, run, outageId }: any) {
    const [note, setNote] = useState('')
    const why = !canWork && 'Field Engineer role required'
    return (
        <>
            <Facts
                items={[
                    ['Task', show(task.number)],
                    ['State', <Pill tone={task.task_state === 'completed' ? 'good' : task.task_state === 'blocked' ? 'critical' : 'info'}>{label(task.task_state)}</Pill>],
                    ['Site', show(task.site)],
                    ['Required skill', show(task.required_skill)],
                    ['Assignment group', show(task.assignment_group)],
                    ['Assignee', show(task.assigned_to)],
                    ['Completed', time(task.completed_at)],
                ]}
            />
            <div className="row">
                {(NEXT[task.task_state] || []).map(([state, name]) => (
                    <Button
                        key={state}
                        kind={state === 'blocked' ? 'danger' : 'primary'}
                        busy={busy}
                        why={why}
                        onClick={() =>
                            run(async () => {
                                await api.transitionTask(task.sys_id, state)
                                return { message: `Task moved to ${label(state)}.` }
                            })
                        }
                    >
                        {name}
                    </Button>
                ))}
            </div>
            <label>
                Work note
                <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
            <Button
                kind="secondary"
                busy={busy}
                why={why || (!note.trim() && 'Type a note')}
                onClick={() =>
                    run(async () => {
                        const result = await api.action(outageId, 'task-note', { task_id: task.sys_id, note })
                        setNote('')
                        return result
                    })
                }
            >
                Add work note
            </Button>
            {task.work_notes && <pre className="notes">{task.work_notes}</pre>}
        </>
    )
}

export default function Execution({ data, perms, busy, run, act }: TabProps) {
    const [comment, setComment] = useState('')
    const [restoredAt, setRestoredAt] = useState('')
    const outage = data.outage
    const state = data.approval?.state || 'not_requested'
    const tasks: any[] = data.recovery_tasks
    const care = data.customer_care
    const check = data.verification
    const resolved = outage.status === 'resolved'
    const taskDone = tasks.some((t) => t.task_state === 'completed')
    const verifyWhy =
        (!perms.noc && 'NOC role required') || (resolved && 'Outage resolved') || (!taskDone && 'Complete the field task first')
    const decideWhy = !perms.approve && 'Only a NOC Lead can approve or reject'

    return (
        <>
            {!data.limited && (
                <Card title="Approval">
                    <Facts
                        items={[
                            ['Requested action', show(data.approval.detail.requested_action)],
                            ['State', <Pill tone={state === 'approved' ? 'good' : state === 'rejected' ? 'critical' : state === 'requested' ? 'warning' : 'neutral'}>{label(state)}</Pill>],
                            [
                                'Approver',
                                show(
                                    data.approval.detail.approvals
                                        .map((a: any) => `${a.approver} (${label(a.state)}, ${time(a.updated_on)})`)
                                        .join('; ')
                                ),
                            ],
                        ]}
                    />
                    {state === 'requested' && (
                        <>
                            <label>
                                Comment (required to reject)
                                <textarea rows={2} value={comment} onChange={(e) => setComment(e.target.value)} />
                            </label>
                            <div className="row">
                                <Button kind="good" busy={busy} why={decideWhy} onClick={() => act('decide', { decision: 'approved', comment })}>
                                    Approve
                                </Button>
                                <Button
                                    kind="danger"
                                    busy={busy}
                                    why={decideWhy || (!comment.trim() && 'Enter a reason')}
                                    onClick={() => act('decide', { decision: 'rejected', comment })}
                                >
                                    Reject
                                </Button>
                            </div>
                        </>
                    )}
                    {state === 'not_requested' && <p className="muted">Submit a recommendation from the Recovery Decision tab.</p>}
                    {data.approval.history && (
                        <>
                            <h4>History (requester, decision, reason)</h4>
                            <pre className="notes">{data.approval.history}</pre>
                        </>
                    )}
                </Card>
            )}

            {(!data.limited || perms.field) && (
                <Card title="Recovery task">
                    {tasks.length === 0 ? (
                        <>
                            <p className="empty">
                                {state === 'rejected' ? 'Recovery was rejected, so no task exists.' : 'A task is created when recovery is approved.'}
                            </p>
                            {state === 'approved' && !resolved && (
                                <Button busy={busy} why={!perms.noc && 'NOC role required'} onClick={() => act('create-task')}>
                                    Create recovery task
                                </Button>
                            )}
                        </>
                    ) : (
                        tasks.map((task) => (
                            <Task key={task.sys_id} task={task} canWork={perms.field} busy={busy} run={run} outageId={outage.sys_id} />
                        ))
                    )}
                </Card>
            )}

            {!data.limited && (
                <Card title="Restoration verification">
                    <ul className="checklist">
                        <li className={taskDone ? 'ok' : ''}>{taskDone ? '✓' : '○'} Field task completed</li>
                        <li className={check.active_alarms === 0 ? 'ok' : ''}>
                            {check.active_alarms === 0 ? '✓ All alarms cleared' : `○ ${check.active_alarms} alarms still active`}
                        </li>
                        <li className={check.service_test_passed ? 'ok' : ''}>
                            {check.service_test_passed ? '✓ Service test passed' : '○ Service test not passed'}
                        </li>
                    </ul>
                    {resolved ? (
                        <Notice tone="good">
                            <strong>Outage resolved.</strong> Verified by {show(check.verified_by)} at {time(check.verified_at)}. Restored{' '}
                            {time(check.actual_restore_time)}.
                        </Notice>
                    ) : (
                        <>
                            <div className="row">
                                <Button kind="secondary" busy={busy} why={verifyWhy} onClick={() => act('clear-alarms')}>
                                    Record alarm clearance (simulated)
                                </Button>
                                <Button kind="good" busy={busy} why={verifyWhy} onClick={() => act('service-test', { passed: true })}>
                                    Service test passed
                                </Button>
                                <Button kind="danger" busy={busy} why={verifyWhy} onClick={() => act('service-test', { passed: false })}>
                                    Service test failed
                                </Button>
                            </div>
                            {check.block_reasons.length > 0 && (
                                <Notice tone="warning">Resolution blocked: {check.block_reasons.join('; ')}.</Notice>
                            )}
                            <label>
                                Actual restoration time (leave blank for now)
                                <input type="datetime-local" value={restoredAt} onChange={(e) => setRestoredAt(e.target.value)} />
                            </label>
                            <Button
                                busy={busy}
                                why={(!perms.noc && 'NOC role required') || (!check.resolution_allowed && 'All checks must pass')}
                                onClick={() => act('resolve', { restored_at: toServerTime(restoredAt) })}
                            >
                                Verify and resolve
                            </Button>
                        </>
                    )}
                </Card>
            )}

            <Card title="Customer care status">
                {care ? (
                    <>
                        <p className="headline">{care.message}</p>
                        <p className="muted">
                            {care.etr ? `Approved ETR ${time(care.etr)} · ` : ''}
                            {care.restored_at ? `Restored ${time(care.restored_at)} · ` : ''}
                            Updated {time(care.updated_at)}
                        </p>
                    </>
                ) : (
                    <p className="empty">No approved customer message yet.</p>
                )}
            </Card>
        </>
    )
}
