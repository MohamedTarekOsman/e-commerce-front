/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'

// Read the stored account up front instead of deciding after the first render:
// an undecided route used to render the protected page for a moment (and fire
// its requests) before bouncing a visitor to the login page.
const ProtectedRouteHook = () => {

    const [userData, setUserData] = useState(JSON.parse(localStorage.getItem("user")))
    const [isUser, setIsUser] = useState(() => {
        const stored = JSON.parse(localStorage.getItem("user"))
        return stored != null && stored.role === "user"
    })
    const [isAdmin, setIsAdmin] = useState(() => {
        const stored = JSON.parse(localStorage.getItem("user"))
        return stored != null && stored.role !== "user"
    })

    useEffect(() => {
        if (userData != null) {
            if (userData.role === "user") {
                setIsUser(true)
                setIsAdmin(false)
            } else {
                setIsUser(false)
                setIsAdmin(true)
            }
        } else {
            setIsAdmin(false)
            setIsUser(false)
        }
    }, [])



    return [isUser, isAdmin, userData]
}

export default ProtectedRouteHook
