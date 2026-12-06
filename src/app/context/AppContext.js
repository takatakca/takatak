'use client';
import axios from 'axios';
import React, { createContext, useState, useEffect } from 'react';
import {jwtDecode} from "jwt-decode";
import { useRouter } from 'next/navigation';


// Backend base URL; set NEXT_PUBLIC_API_URL to point at another backend.
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://takatak.onrender.com';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [upmindClientId, setUpmindClientId] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const router = useRouter();

    const [orders, setOrders] = useState([]);
const [invoices, setInvoices] = useState([]);
const [activity, setActivity] = useState([]);

const [summary, setSummary] = useState({
  totalOrders: 0,
  totalInvoices: 0,
  unpaidInvoices: 0,
  activeTickets: 0,
});


    const INACTIVITY_LIMIT = 10 * 60 * 60 * 1000; // 10 hours in ms

    //  Auto-logout on inactivity
    useEffect(() => {
      let timeout;

      const resetTimer = () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          const token = sessionStorage.getItem("authToken");
          if(token){
            console.log("User inactive for 10 hours. Logging out...");
            sessionStorage.removeItem("authToken");
            setUser(null);
            router.push('/login');
            }
        }, INACTIVITY_LIMIT);
      };

      const activityEvents = ['mousemove', 'keydown', 'scroll', 'click'];
      activityEvents.forEach(event =>
        window.addEventListener(event, resetTimer)
      );

      resetTimer(); // Start timer on mount

      return () => {
        activityEvents.forEach(event =>
          window.removeEventListener(event, resetTimer)
        );
        clearTimeout(timeout);
      };
    }, [INACTIVITY_LIMIT, router]);

    const signup = async(regData)=>{
        setLoading(true);
        try {
            const res = await axios.post(`${API_URL}/auth/register`, regData);
            if (res.data.user) 
              setUser(res.data.user);
            return res.data;
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const login = async (loginData) => {
    setLoading(true);
    try {
      // Allow time for a cold start, then release the form so the customer can retry.
      const res = await axios.post(`${API_URL}/auth/login`, loginData, { timeout: 65_000 });
      if (res.data.user) 
        setUser(res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const verifyotp = async (verifyotpData)=>{
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/verify-otp`, verifyotpData);
      if (res.data.user) 
        setUser(res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }finally{
      setLoading(false);
    }
  }

  const resendcode = async(data)=>{
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/resend-code`, data);
      if (res.data.user) 
        setUser(res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }finally{
      setLoading(false);
    }
  }

   // ✅ New logout function
  const logout = async () => {
    try {
      await axios.post(
        `${API_URL}/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      sessionStorage.removeItem("authToken");
      setUser(null);
      setOrders([]);
      setInvoices([]);
      setActivity([]);
      router.push("/login");
    }
  };

  const dashboard = async()=>{
    const token = sessionStorage.getItem("authToken");
    if (!token) throw new Error("No auth token");

    try {
      const res = await axios.get(`${API_URL}/user/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }); 


        const { user, orders, invoices, activity } = res.data;

    if (user) {
      setUser(user);

      // Optionally: you can also store orders, invoices, activity in context
      setOrders(orders || []);
      setInvoices(invoices || []);
      setActivity(activity || []);

        // build summary
  const summaryData = {
    totalOrders: orders?.length || 0,
    totalInvoices: invoices?.length || 0,
    unpaidInvoices: invoices?.filter(inv => inv.status === "unpaid").length || 0,
    activeTickets: activity?.filter(act => act.type === "ticket" && act.status === "open").length || 0,
  };
  setSummary(summaryData);

      return { user, orders, invoices, activity, summary: summaryData};
    } else {
      throw new Error("Invalid dashboard response");
    }
    } catch (err) {
       console.error("Dashboard fetch failed:", err);
    throw err;
    } finally {
      setLoading(false);
      
    }
  }


  const fetchUpmindClientId = async () => {
    // setLoading(true);
    try {
      const token = sessionStorage.getItem("authToken");
      if (!token){
        setUpmindClientId(null);
        return null;
      }

      const res = await axios.get(
        `${API_URL}/user/upmindClientId`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const { upmindToken } = res.data;

      // Decode JWT to extract clientId
      const decoded = jwtDecode(upmindToken);      
      setUpmindClientId(decoded.upmindId);
      return decoded.upmindId;
    } catch (err) {
      console.error("Failed to fetch Upmind clientId:", err);
      setUpmindClientId(null);
    }finally {
      setLoading(false);
    }
  };



    return (
    <AppContext.Provider value={{ user, loading, orders, invoices, activity, upmindClientId, summary, signup, login, verifyotp, resendcode, logout, fetchUpmindClientId, dashboard}}>
      {children}
    </AppContext.Provider>
  );
};