"use client";
import { useEffect, useState, useRef, useContext } from "react";
import Link from 'next/link';
import styles from "./page.module.css"
import { TbWorldWww } from "react-icons/tb";
import { ShoppingCart, SearchCheck, Smartphone, MapPin, PhoneCall, Plane, Users, Heart, Building, Menu, X } from "lucide-react";
import { AppContext } from "@/app/context/AppContext";
// import { AppContext } from "../context/AppContext";

const links = [
    { id: 4, title: "Domain", url: "/domain", icon: <TbWorldWww size={23} />, searchType: "domain" },
    { id: 2, title: "Hosting", url: "/hosting", icon: <img src="/img/host.png" width={20} height={20} alt="Hosting" style={{ filter: "invert(1)" }} />, searchType: "hosting" },
    { id: 1, title: "Mobile Apps", icon: <Smartphone size={16} />, searchType: "mobile" },
    { id: 5, title: "Local Listings", icon: <MapPin size={16} />, searchType: "local",  },
    { id: 6, title: "Lead Generation", icon: <Users size={16} />, searchType: "leads" },
    { id: 7, title: "VoIP Phone", icon: <PhoneCall size={16} />, searchType: "voip" },
    { id: 8, title: "Cuba Travel", icon: <Plane size={16} />, searchType: "travel" },
    { id: 9, title: "Social Platform", icon: <Users size={16} />, searchType: "social" },
    { id: 10, title: "Dating", icon: <Heart size={16} />, searchType: "dating" },
    { id: 11, title: "Property Management", icon: <Building size={16} />, searchType: "property" },
]

export default function Navbar() {
    const { user, logout } = useContext(AppContext)
    const [selectedService, setSelectedService] = useState("Mobile Apps");
    const [searchQuery, setSearchQuery] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scriptLoaded, setScriptLoaded] = useState(false);
    const upmRef = useRef(null);

    const handleLogout = () => {
    logout();
    setMenuOpen(false); // close mobile menu after logout
};

    useEffect(() => {
        // layout.js loads the Upmind script once; loading it again here throws
        // "upm-dac has already been used" and breaks hydration. Wait for it instead.
        let active = true;
        customElements.whenDefined('upm-dac').then(() => {
            if (active) setScriptLoaded(true);
        });
        return () => { active = false; };
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();

        if (selectedService !== "Domain") {
            console.log(`Searching for "${searchQuery}" in category: ${selectedService}`);
            // Add your custom search logic for other categories here
        }
    };

    const renderSearchInput = () => {
        if (selectedService === "Domain" && scriptLoaded) {
            // Only show Upmind widget for Domain search
            return (
                <div className="w-full">
                    <upm-dac
                        ref={upmRef}
                        order-config-url="https://fimjpyw0mnzy.upmind.app/order/product"
                        currency-code="CAD"
                        style={{ display: 'block', width: '100%' }}
                    ></upm-dac>
                </div>
            );
        } else {
            // Generic search for other categories
            return (
                <form onSubmit={handleSearch} className="flex w-full">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={`Search ${selectedService.toLowerCase()}...`}
                        className={`flex-1 px-4 py-2 outline-none ${styles.search}`}
                    />
                    <button
                        type="submit"
                        className={`bg-blue-600 text-white hover:bg-blue-700 ${styles.icon}`}
                    >
                        <SearchCheck size={20} />
                    </button>
                </form>
            );
        }
    };

    return (
        <div className={`fixed top-0 left-0 w-full z-50 bg-black flex flex-col gap-5 ${styles.topbar}`}>
            {/* Top Bar */}
            <div className={`text-white text-xs md:text-sm flex justify-between px-4 py-1 bg-gray-800 ${styles.hd}`}>
                <p className="truncate">THE AMAZON OF SERVICES | Quebec to Cuba | 1-800-TAKATAK</p>
                <p className="hidden md:block">Free setup on all business packages | 24/7 Support</p>
            </div>

            {/* Main Navbar */}
            <div className={`text-white flex items-center justify-between px-4 py-3 bg-black ${styles.logo}`}>
                {/* Logo */}
                <div className="text-xl md:text-2xl font-bold text-white">
                    <Link href="/">TAKATAK</Link>
                </div>

                {/* Search Section (hidden on mobile, full on md+) */}
                <div className="hidden md:flex items-center border border-gray-300 rounded-md overflow-hidden w-1/2">
                    <select
                        value={selectedService}
                        onChange={(e) => {
                            setSelectedService(e.target.value);
                            setSearchQuery("");
                        }}
                        className={` text-sm outline-none border-r border-gray-300 bg-white text-black ${styles.search}`}
                    >
                        {links
                            .filter(link => link.searchType)
                            .map((link) => (
                                <option key={link.id} className="text-black">{link.title}</option>
                            ))
                        }
                    </select>
                    {renderSearchInput()}
                </div>

                {/* Account + Cart + Mobile Menu */}
                <div className="flex items-center gap-4">
                    {/* Desktop */}
                    <div className="hidden md:flex items-center gap-6">
                  {user ? (
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer hover:text-orange-400">
                                <Users size={22} />
                                <span className="font-semibold">Dashboard</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-sm hover:text-red-500"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="text-sm">
                            <p>
                                <Link
                                    href="/login"
                                    className="cursor-pointer hover:underline underline-offset-4"
                                >
                                    Hello, sign in
                                </Link>
                            </p>
                            <p>
                                <Link
                                    href="/signup"
                                    className="font-semibold cursor-pointer hover:underline underline-offset-4"
                                >
                                    Account
                                </Link>
                            </p>
                        </div>
                    )}

                        <div className="flex items-center gap-1 cursor-pointer">
                            <ShoppingCart size={22} />
                            <span className="text-sm font-semibold">Cart (0)</span>
                        </div>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Search */}
            <div className={`md:hidden px-4 ${styles.mobsearc}`}>
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                <select
                    value={selectedService}
                    onChange={(e) => {
                        setSelectedService(e.target.value);
                        setSearchQuery("");
                    }}
                    className={`text-sm outline-none border border-gray-300 mb-2 bg-white text-black ${styles.selec}`}
                >
                    {links
                        .filter(link => link.searchType)
                        .map((link) => (
                            <option key={link.id}>{link.title}</option>
                        ))
                    }
                </select>
                {renderSearchInput()}
                </div>
            </div>

            {/* Secondary Menu */}
            <div className={`flex items-center justify-start gap-3 px-4 py-2 text-sm text-white overflow-x-auto bg-gray-900 ${styles.deal}`}>
                {/* Today's Deals */}
                <button className={`bg-blue-500 px-3 py-1 rounded-sm font-semibold whitespace-nowrap hover:bg-blue-600 ${styles.deal}`}>
                    Today&apos;s Deals
                </button>

                {/* Scrollable Links */}
                <div className="flex items-center gap-6">
                    {links.map((deal) => (
                        <div key={deal.id} className="flex items-center gap-1 hover:text-orange-400 whitespace-nowrap">
                            {deal.icon}
                            {(deal.title === "Domain" || deal.title === "Hosting") ? (
                                <a href={deal.url}>{deal.title}</a>
                            ) : deal.url ? (
                                <Link href={deal.url}>{deal.title}</Link>
                            ) : (
                                <span
                                    className='cursor-pointer hover:underline underline-offset-4'
                                    onClick={() => {
                                        setSelectedService(deal.title);
                                        setSearchQuery("");
                                    }}
                                >
                                    {deal.title}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3 space-y-3 text-black">
                    {user ? (
                        <>
                            <Link href="/dashboard" onClick={() => setMenuOpen(false)}>
                                Dashboard
                            </Link>
                            <button onClick={handleLogout} className="block text-left w-full hover:text-red-500">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" onClick={() => setMenuOpen(false)}>
                                Hello, sign in
                            </Link>
                            <Link href="/signup" onClick={() => setMenuOpen(false)}>
                                Account
                            </Link>
                            <p className="cursor-pointer">Cart (0)</p>
                        </>
                    )}
                    <div className="flex items-center gap-1 cursor-pointer">
                        <ShoppingCart size={22} />
                        <span className="text-sm font-semibold">Cart (0)</span>
                    </div>

                </div>
            )}
        </div>
    );
}
