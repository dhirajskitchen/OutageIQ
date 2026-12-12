import React, { useEffect, useState } from 'react'
import { api } from './api'
import { LoadState, Notice, useData } from './ui'
import CommandCentre from './screens/CommandCentre'
import History from './screens/History'
import Workspace from './screens/Workspace'
import './app.css'

type Route = { view: string; outage: string; tab: string }

// The URL holds the selected outage and tab, so reload and Back keep the same context.
const readRoute = (): Route => {
    const query = new URLSearchParams(window.location.search)
    return { view: query.get('view') || '', outage: query.get('outage') || '', tab: query.get('tab') || 'alarms' }
}

const remember = (id?: string) => {
    if (id) sessionStorage.setItem('outageiq.outage', id)
    return sessionStorage.getItem('outageiq.outage') || ''
}

export default function App() {
    const [route, setRoute] = useState<Route>(readRoute)
    const session = useData<any>(api.session, 'session')
    const selected = remember(route.outage)

    useEffect(() => {
        const onPop = () => setRoute(readRoute())
        window.addEventListener('popstate', onPop)
        return () => window.removeEventListener('popstate', onPop)
    }, [])

    const navigate = (params: Record<string, string>) => {
        const query = new URLSearchParams(params).toString()
        window.history.pushState({}, '', window.location.pathname + (query ? `?${query}` : ''))
        setRoute(readRoute())
    }
    const openOutage = (outage: string, tab = 'alarms') => navigate({ outage, tab })

    const perms = session.data?.permissions
    const current = route.outage ? 'outage' : route.view === 'history' ? 'history' : 'home'
    const links = [
        { id: 'home', name: 'NOC Command Centre', go: () => navigate({}) },
        ...(selected ? [{ id: 'outage', name: 'Current outage', go: () => openOutage(selected, route.tab) }] : []),
        { id: 'history', name: 'History & MTTR', go: () => navigate({ view: 'history' }) },
    ]

    return (
        <div className="shell">
            <aside>
                <div className="logo">
                    OutageIQ<small>Telecom Outage Operations</small>
                </div>
                <nav>
                    {links.map((l) => (
                        <button type="button" key={l.id} className={current === l.id ? 'active' : ''} onClick={l.go}>
                            {l.name}
                        </button>
                    ))}
                </nav>
                <div className="who">
                    {session.data?.user_name}
                    <small>Demo data · simulated network</small>
                </div>
            </aside>
            <main>
                <LoadState data={session} />
                {perms && !perms.access && (
                    <Notice tone="critical">Permission denied. Your account has no OutageIQ role.</Notice>
                )}
                {perms?.access &&
                    (current === 'outage' ? (
                        <Workspace
                            key={route.outage}
                            outageId={route.outage}
                            tab={route.tab}
                            perms={perms}
                            go={(tab) => openOutage(route.outage, tab)}
                        />
                    ) : current === 'history' ? (
                        <History open={openOutage} />
                    ) : (
                        <CommandCentre perms={perms} open={openOutage} />
                    ))}
            </main>
        </div>
    )
}
