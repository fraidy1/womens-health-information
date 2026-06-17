import { useState, useEffect } from "react";
import { AuthContext } from "./authContex";

const AuthProvider = (props) => {

    const [role, setRole] = useState("UNSIGNED");

    useEffect(() => {
        const storedRole = localStorage.getItem('role');
        const token = localStorage.getItem('token');

        if (storedRole && token) {
            setRole(storedRole);
        } else {
            localStorage.removeItem('role');
            localStorage.removeItem('user name');
            localStorage.removeItem('token');
            setRole('UNSIGNED');
        }
    }, []);

    return (
    <AuthContext.Provider value={{ role, setRole }}>
        {props.children}
    </AuthContext.Provider>);

}
export default AuthProvider;