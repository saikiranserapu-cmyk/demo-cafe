import React, { useState } from 'react';
import { ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar({ onBookingClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header style={styles.header}>
      <div style={styles.navContainer}>
        {/* Logo Section */}
        <div style={styles.logoContainer}>
          <a href="#" style={styles.logoTitle}>Tastyc</a>
          <span style={styles.logoSub}>FOOD & DRINKS</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" style={styles.desktopNav}>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <a href="#" style={{ ...styles.navLink, ...styles.navLinkActive }}>
                Home <ChevronDown size={14} style={styles.chevron} />
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="#" style={styles.navLink}>
                Pages <ChevronDown size={14} style={styles.chevron} />
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="#menu" style={styles.navLink}>
                Menu <ChevronDown size={14} style={styles.chevron} />
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="#" style={styles.navLink}>
                Order <ChevronDown size={14} style={styles.chevron} />
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="#" style={styles.navLink}>Blog</a>
            </li>
            <li style={styles.navItem}>
              <a href="#" style={styles.navLink}>Contact</a>
            </li>
            <li style={styles.navItem}>
              <a href="#" style={styles.navLink}>
                Shop <ChevronDown size={14} style={styles.chevron} />
              </a>
            </li>
          </ul>
        </nav>

        {/* Right Section (Cart, Reservation Button, Hamburger) */}
        <div style={styles.rightActions}>
          <button style={styles.cartButton} aria-label="Shopping Cart">
            <ShoppingBag size={20} color="#cfa670" />
            <span style={styles.cartBadge}>0</span>
          </button>
          
          <button 
            className="btn-gold reserve-btn" 
            style={styles.reserveBtn}
            onClick={onBookingClick}
          >
            Reservation
          </button>

          <button 
            className="hamburger-btn"
            style={styles.hamburger} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} color="#fdfbf7" /> : <Menu size={24} color="#fdfbf7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="glass-panel" style={styles.mobileDrawer}>
          <ul style={styles.mobileNavList}>
            <li><a href="#" style={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#" style={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>Pages</a></li>
            <li><a href="#menu" style={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>Menu</a></li>
            <li><a href="#" style={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>Order</a></li>
            <li><a href="#" style={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>Blog</a></li>
            <li><a href="#" style={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
            <li><a href="#" style={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>Shop</a></li>
            <li style={{ marginTop: '20px' }}>
              <button 
                className="btn-gold" 
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookingClick();
                }}
              >
                Reservation
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

const styles = {
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 100,
    backgroundColor: 'rgba(11, 39, 33, 0.4)',
    borderBottom: '1px solid rgba(207, 166, 112, 0.1)',
    backdropFilter: 'blur(10px)',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 8%',
    maxWidth: '1800px',
    margin: '0 auto',
    width: '100%',
  },
  logoContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  logoTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '32px',
    fontWeight: '700',
    color: '#fdfbf7',
    textDecoration: 'none',
    letterSpacing: '0.05em',
    lineHeight: '1',
    borderBottom: '2px solid #cfa670',
    paddingBottom: '2px',
  },
  logoSub: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '9px',
    color: '#cfa670',
    letterSpacing: '0.3em',
    marginTop: '4px',
    fontWeight: '600',
  },
  desktopNav: {},
  navList: {
    display: 'flex',
    listStyle: 'none',
    gap: '30px',
    alignItems: 'center',
  },
  navItem: {
    position: 'relative',
  },
  navLink: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '13px',
    fontWeight: '500',
    color: '#a3b8b4',
    textDecoration: 'none',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'all 0.3s ease',
  },
  navLinkActive: {
    color: '#cfa670',
    borderBottom: '2px solid #cfa670',
    paddingBottom: '4px',
  },
  chevron: {
    marginTop: '1px',
    color: '#cfa670',
  },
  rightActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  cartButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px',
    transition: 'transform 0.3s ease',
  },
  cartBadge: {
    position: 'absolute',
    top: '-2px',
    right: '-2px',
    backgroundColor: '#2bb352',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '700',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Inter', sans-serif",
  },
  reserveBtn: {},
  hamburger: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
  },
  mobileDrawer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
    padding: '30px 8%',
    borderBottom: '1px solid rgba(207, 166, 112, 0.2)',
    boxShadow: '0 15px 30px rgba(0,0,0,0.5)',
  },
  mobileNavList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  mobileNavLink: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    fontWeight: '500',
    color: '#fdfbf7',
    textDecoration: 'none',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    display: 'block',
    padding: '8px 0',
  },
};
