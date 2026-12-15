import { useCallback, useRef, useState } from 'react'

/**
 * Wraps a submit handler so the button can show it is working, and so a second
 * tap cannot send the same request twice while the first one is still open.
 */
const useBusy = (handler) => {
    const [busy, setBusy] = useState(false)
    const running = useRef(false)

    const run = useCallback(async (...args) => {
        if (running.current) return
        running.current = true
        setBusy(true)
        try {
            await handler(...args)
        } finally {
            running.current = false
            setBusy(false)
        }
    }, [handler])

    return [run, busy]
}

export default useBusy
