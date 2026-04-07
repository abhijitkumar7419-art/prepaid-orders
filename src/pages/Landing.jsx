import React, { useState } from "react";
import { checkConnection } from "../lib/stellar.js";

export default function Landing({ onConnected }) {
    const [connecting, setConnecting] = useState(false);
    const [error, setError] = useState(null);

    const handleConnect = async () => {
        setConnecting(true);
        setError(null);
        try {
            const user = await checkConnection();
            if (user) {
                onConnected(user);
            } else {
                setError("No wallet found. Please install Freighter and try again.");
            }
        } catch (err) {
            setError(err?.message || "Connection failed. Please try again.");
        } finally {
            setConnecting(false);
        }
    };

    return (
        <div className="landing-root">
            {/* ---- Nav Bar ---- */}
            <nav className="landing-nav">
                <span className="landing-brand">
                    <span className="landing-brand-icon">&#128722;</span>
                    Prepaid Orders
                </span>
                <button
                    id="connect-wallet-btn"
                    className={`landing-connect-btn${connecting ? " btn-loading" : ""}`}
                    onClick={handleConnect}
                    disabled={connecting}
                >
                    {connecting ? "" : "Connect Wallet"}
                </button>
            </nav>

            {/* ---- Hero Content ---- */}
            <div className="landing-hero">
                <div className="landing-glass">
                    <div className="landing-badge">Stellar · Soroban</div>
                    <h1 className="landing-title">Prepaid Orders</h1>
                    <p className="landing-subtitle">
                        Create, pay, confirm, ship, deliver, and dispute prepaid orders
                        secured on the Stellar blockchain.
                    </p>

                    {/* Pipeline preview */}
                    <div className="landing-pipeline">
                        {["Created", "Paid", "Confirmed", "Shipped", "Delivered"].map((step, i, arr) => (
                            <React.Fragment key={step}>
                                <div className="lp-step">
                                    <span className="lp-dot">{i + 1}</span>
                                    <span className="lp-label">{step}</span>
                                </div>
                                {i < arr.length - 1 && <span className="lp-arrow">&#8594;</span>}
                            </React.Fragment>
                        ))}
                    </div>

                    <button
                        id="connect-wallet-hero-btn"
                        className={`landing-hero-btn${connecting ? " btn-loading" : ""}`}
                        onClick={handleConnect}
                        disabled={connecting}
                    >
                        {connecting ? "" : "Connect Wallet to Get Started"}
                    </button>

                    {error && <p className="landing-error">{error}</p>}
                </div>
            </div>
        </div>
    );
}
