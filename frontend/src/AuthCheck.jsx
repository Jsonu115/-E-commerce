// src/components/AuthCheck.jsx
import React from "react";
import { Navigate } from "react-router-dom";

//Helper: validate token
function isTokenValid(token){
    if(!token) return false;

    try{
        const payload = JSON.parse(atob(token.split(".")[1]));
        const expiry = payload.exp * 1000; //JWT exp in ms
        return Date.now() < expiry;
    }catch(error){
        console.error("Token validation error:", error);
        return false;
    }
}

// Component: wrapper for protected routes
const AuthCheck = ({ children }) => {
    const token = localStorage.getItem("token");
    const isTokenValidFlag = isTokenValid(token);
    if (!isTokenValidFlag) {
        return <Navigate to="/account" />;
    }
    return children;
};

// Utility : quick check for login (eg., in navbar/sidebar)
const checkLogin = () => {
    const token = localStorage.getItem("token");
    return isTokenValid(token);
}

// profile from api 
const getProfile = async () => {
    const token = localStorage.getItem("token");
    const isTokenValidFlag = isTokenValid(token);
    if (!isTokenValidFlag) {
        return null;
    }
    try {
        const response = await fetch("http://localhost:5050/api/user/profile", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        
        if (!response.ok) {
            console.error("Profile fetch error:", response.statusText);
            return null;
        }
        const data = await response.json();
        if (data.success && data.user.status === "active") {
            return data.user || null;
        }
        return null;
    } catch (error) {
        console.error("Profile fetch error:", error);
        return null;
    }
}

// Logout function
const logout = () => {
    localStorage.removeItem("token");
    window.location.href = '/account';
}

export { AuthCheck, checkLogin, getProfile, logout };