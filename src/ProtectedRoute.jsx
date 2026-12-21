// import { Navigate } from "react-router-dom"

// function ProtectedRoute({ children, role }) {
//     const user = JSON.parse(localStorage.getItem("user"))
//     const token = localStorage.getItem("token")

//     if (!user || !token){
//         return <Navigate to="/LogIn" replace />
//     } 
//     if (user.role !== role) {
//         return <Navigate to={user.role === "admin" ? "/TraderPage" : "/"} replace />
//     }
//     return children
// }

// export default ProtectedRoute

import { Navigate } from "react-router-dom"

function ProtectedRoute({ children, role }) {
    const user = JSON.parse(localStorage.getItem("user"))
    const token = localStorage.getItem("token")

    if (!user || !token) {
        return <Navigate to="/LogIn" replace />
    }

    const allowedRoles = [].concat(role || [])

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        return <Navigate to={user.role === "admin" ? "/TraderPage" : "/"} replace />
    }

    return children
}

export default ProtectedRoute