import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

function Navigation({ connectedAccount, connectWallet }) {
  const truncateAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">⛓️</span>
          Supply Chain Tracker
        </Link>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Dashboard</Link>
          </li>
          <li className="navbar-item">
            <Link to="/create" className="navbar-link">Create Product</Link>
          </li>
          <li className="navbar-item">
            <Link to="/alerts" className="navbar-link">Alerts</Link>
          </li>
        </ul>

        <div className="navbar-right">
          {connectedAccount ? (
            <div className="wallet-info">
              <span className="wallet-address">{truncateAddress(connectedAccount)}</span>
            </div>
          ) : (
            <button className="connect-btn" onClick={connectWallet}>
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
