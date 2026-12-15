import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

const ProtectedRoute = ({ auth, children }) => {
    const location = useLocation()

    if (auth === false) {
        // remember where the visitor was heading, so signing in brings them back
        // there instead of dropping them on the home page. A card payment returns
        // to /user/allorders?session_id=... and a shopper without a session must
        // still land on that confirmation after signing in.
        const back = encodeURIComponent(location.pathname + location.search)
        return <Navigate to={`/login?redirect=${back}`} replace />
    }

    return children ? children : <Outlet />
}

export default ProtectedRoute
