import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import './leaflet.css'
import 'leaflet.heat'
import { Notice } from './ui'

export type MapSite = {
    sys_id: string
    name: string
    site_code: string
    latitude: number | null
    longitude: number | null
    subscribers: number
    cells: number
    active_alarms: number
    resolved: boolean
    outages: { outage_sys_id: string; label: string; priority: string }[]
}

type Props = { sites: MapSite[]; open?: (outageId: string) => void }

// Popups are built with textContent so record values are never parsed as HTML.
function popup(site: MapSite, open?: Props['open']) {
    const box = document.createElement('div')
    box.className = 'map-popup'
    const line = (text: string, tag = 'span') => {
        const el = document.createElement(tag)
        el.textContent = text
        box.appendChild(el)
    }
    line(`${site.name} (${site.site_code})`, 'strong')
    line(`${site.subscribers.toLocaleString('en-IN')} subscribers on ${site.cells} cells`)
    line(site.resolved ? 'Service restored' : `${site.active_alarms} active alarms`)
    site.outages.forEach((o) => {
        if (!open) return line(`${o.label} · P${o.priority || '–'}`)
        const button = document.createElement('button')
        button.type = 'button'
        button.className = 'link'
        button.textContent = `Open ${o.label}`
        button.onclick = () => open(o.outage_sys_id)
        box.appendChild(button)
    })
    return box
}

export default function SiteMap({ sites, open }: Props) {
    const element = useRef<HTMLDivElement>(null)
    const map = useRef<any>(null)
    const layers = useRef<any>(null)
    const framed = useRef('')
    const [tilesFailed, setTilesFailed] = useState(false)

    const placed = sites.filter((s) => s.latitude !== null && s.longitude !== null)
    const unplaced = sites.filter((s) => s.latitude === null || s.longitude === null)
    const peak = Math.max(1, ...placed.map((s) => s.subscribers))
    const hasMap = placed.length > 0

    useEffect(() => {
        if (!hasMap || !element.current) return
        const created = L.map(element.current, { scrollWheelZoom: false })
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
            attribution: '© OpenStreetMap contributors',
            referrerPolicy: 'strict-origin-when-cross-origin',
        })
            .on('tileerror', () => setTilesFailed(true))
            .addTo(created)
        layers.current = L.layerGroup()
        map.current = created
        framed.current = ''
        return () => {
            created.remove()
            map.current = null
        }
    }, [hasMap])

    useEffect(() => {
        const current = map.current
        if (!current) return
        // Move the view only when the set of sites changes, so a refresh keeps the user's zoom.
        const key = placed.map((s) => s.sys_id).sort().join()
        if (key !== framed.current) {
            framed.current = key
            current.fitBounds(
                placed.map((s) => [s.latitude!, s.longitude!] as [number, number]),
                { padding: [60, 60], maxZoom: 14 }
            )
        }

        layers.current.clearLayers()
        layers.current.addTo(current)
        const hot = placed.filter((s) => !s.resolved)
        if (hot.length) {
            ;(L as any)
                .heatLayer(
                    hot.map((s) => [s.latitude, s.longitude, s.subscribers / peak]),
                    {
                        radius: 55,
                        blur: 35,
                        maxZoom: 1,
                        minOpacity: 0.35,
                        gradient: { 0.35: '#fdd049', 0.65: '#f07c2d', 1: '#b3261e' },
                    }
                )
                .addTo(layers.current)
        }
        placed.forEach((s) => {
            L.circleMarker([s.latitude!, s.longitude!], {
                radius: 7,
                color: '#fff',
                weight: 2,
                fillColor: s.resolved ? '#11713a' : '#17163a',
                fillOpacity: 1,
            })
                .bindTooltip(s.site_code, { permanent: true, direction: 'top', offset: [0, -8] })
                .bindPopup(popup(s, open))
                .addTo(layers.current)
        })
    }, [sites])

    if (!sites.length) return <p className="empty">No affected sites to show.</p>

    return (
        <>
            {hasMap && <div ref={element} className="map" role="region" aria-label="Map of affected sites" />}
            {hasMap && (
                <div className="row small muted">
                    <span>Heat = affected subscribers: fewer</span>
                    <span className="heat-key" aria-hidden="true" />
                    <span>more (peak {peak.toLocaleString('en-IN')} per site). Click a marker for details.</span>
                </div>
            )}
            {tilesFailed && <Notice tone="warning">The street map could not be loaded. Site positions are still shown.</Notice>}
            {unplaced.length > 0 && (
                <Notice tone="warning">
                    No coordinates on the Site record for: {unplaced.map((s) => s.name).join(', ')}.
                </Notice>
            )}
        </>
    )
}
