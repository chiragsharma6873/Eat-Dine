
import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

const LenisScroll = () => {
    const lenisRef = useRef(null)
    const { pathname } = useLocation()

    // Initialize Lenis
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            smoothWheel: true,
            syncTouch: false,
            anchors: {
                offset: -120
            },
        })

        lenisRef.current = lenis

        let rafId

        const raf = (time) => {
            lenis.raf(time)
            rafId = requestAnimationFrame(raf)
        }

        rafId = requestAnimationFrame(raf)

        return () => {
            cancelAnimationFrame(rafId)
            lenis.destroy()
            lenisRef.current = null
        }
    }, [])

    // Scroll to top whenever the page changes
    useEffect(() => {
        lenisRef.current?.scrollTo(0, {
            immediate: true,
            force: true,
        })
    }, [pathname])

    return null
}

export default LenisScroll
