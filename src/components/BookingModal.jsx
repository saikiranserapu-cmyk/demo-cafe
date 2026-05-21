import React, { useState } from 'react';
import { X, Calendar, Users, Clock, Gift } from 'lucide-react';

export default function BookingModal({ activeTableId, onClose, onConfirm }) {
  const [formData, setFormData] = useState({
    name: '',
    guests: '2',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    notes: ''
  });
  
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    
    setSuccess(true);
    setTimeout(() => {
      onConfirm(activeTableId, formData);
      onClose();
    }, 2000);
  };

  return (
    <div style={styles.modalOverlay}>
      <div className="glass-panel" style={styles.modalCard}>
        {/* Close Button */}
        <button style={styles.closeBtn} onClick={onClose}>
          <X size={20} color="#fdfbf7" />
        </button>

        {!success ? (
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Book Table {activeTableId}</h3>
              <p style={styles.modalSubtitle}>Configure your immersive fine dining experience</p>
            </div>

            {/* Guest Name */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Reservation Name</label>
              <input 
                type="text" 
                name="name" 
                placeholder="e.g. Lord Byron"
                value={formData.name}
                onChange={handleChange}
                required
                style={styles.input} 
              />
            </div>

            <div style={styles.row}>
              {/* Guests Count */}
              <div style={{ ...styles.inputGroup, flex: 1 }}>
                <label style={styles.label}>
                  <Users size={12} style={styles.iconInline} /> Guests
                </label>
                <select 
                  name="guests" 
                  value={formData.guests}
                  onChange={handleChange}
                  style={styles.select}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6 Guests</option>
                  <option value="8">8+ Guests</option>
                </select>
              </div>

              {/* Time */}
              <div style={{ ...styles.inputGroup, flex: 1 }}>
                <label style={styles.label}>
                  <Clock size={12} style={styles.iconInline} /> Time Slot
                </label>
                <select 
                  name="time" 
                  value={formData.time}
                  onChange={handleChange}
                  style={styles.select}
                >
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                  <option value="19:00">07:00 PM</option>
                  <option value="21:00">09:00 PM</option>
                  <option value="23:00">11:00 PM</option>
                </select>
              </div>
            </div>

            {/* Date */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Calendar size={12} style={styles.iconInline} /> Select Date
              </label>
              <input 
                type="date" 
                name="date" 
                value={formData.date}
                onChange={handleChange}
                style={styles.input} 
              />
            </div>

            {/* Notes */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Gift size={12} style={styles.iconInline} /> Special Requests / Neon Welcome Message
              </label>
              <textarea 
                name="notes"
                placeholder="Dietary requests or holographic custom subtitle for your table"
                rows="2"
                value={formData.notes}
                onChange={handleChange}
                style={styles.textarea}
              />
            </div>

            <button type="submit" className="btn-gold" style={styles.submitBtn}>
              Activate Reservation
            </button>
          </form>
        ) : (
          <div style={styles.successContainer}>
            <div style={styles.successRing}>
              <div style={styles.successInnerRing}>✓</div>
            </div>
            <h3 style={styles.successTitle}>RESERVATION CONFIGURED</h3>
            <p style={styles.successText}>
              Table {activeTableId} has been successfully secured for {formData.name} on {formData.date} at {formData.time}.
            </p>
            <span style={styles.successFooter}>Synchronizing glowing table nodes...</span>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(6, 25, 21, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(8px)',
  },
  modalCard: {
    width: '90%',
    maxWidth: '480px',
    borderRadius: '1px',
    border: '1.5px solid #cfa670',
    padding: '40px 30px',
    position: 'relative',
    animation: 'modalSlideIn 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    opacity: 0.7,
    transition: 'opacity 0.3s ease',
    '&:hover': {
      opacity: 1,
    },
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  modalHeader: {
    marginBottom: '25px',
    textAlign: 'center',
  },
  modalTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '32px',
    color: '#cfa670',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  modalSubtitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '12px',
    color: '#a3b8b4',
    marginTop: '6px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '20px',
  },
  row: {
    display: 'flex',
    gap: '20px',
  },
  label: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    fontWeight: '600',
    color: '#cfa670',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
  },
  iconInline: {
    marginRight: '6px',
  },
  input: {
    backgroundColor: '#061915',
    border: '1px solid rgba(207, 166, 112, 0.3)',
    color: '#fdfbf7',
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    padding: '12px 16px',
    outline: 'none',
    transition: 'all 0.3s ease',
    borderRadius: '0px',
    '&:focus': {
      borderColor: '#cfa670',
      boxShadow: '0 0 10px rgba(207, 166, 112, 0.2)',
    },
  },
  select: {
    backgroundColor: '#061915',
    border: '1px solid rgba(207, 166, 112, 0.3)',
    color: '#fdfbf7',
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    padding: '12px 16px',
    outline: 'none',
    cursor: 'pointer',
    borderRadius: '0px',
  },
  textarea: {
    backgroundColor: '#061915',
    border: '1px solid rgba(207, 166, 112, 0.3)',
    color: '#fdfbf7',
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    padding: '12px 16px',
    outline: 'none',
    resize: 'none',
    borderRadius: '0px',
  },
  submitBtn: {
    marginTop: '10px',
    width: '100%',
  },
  successContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '30px 10px',
  },
  successRing: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    border: '2px solid #cfa670',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '25px',
    boxShadow: '0 0 20px rgba(207, 166, 112, 0.4)',
    animation: 'pulseGlow 2s infinite',
  },
  successInnerRing: {
    color: '#cfa670',
    fontSize: '32px',
    fontWeight: '300',
  },
  successTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '28px',
    color: '#fdfbf7',
    letterSpacing: '0.05em',
    marginBottom: '15px',
  },
  successText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    color: '#a3b8b4',
    lineHeight: '1.7',
    marginBottom: '20px',
  },
  successFooter: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    color: '#cfa670',
    letterSpacing: '0.05em',
    opacity: 0.7,
  },
};
