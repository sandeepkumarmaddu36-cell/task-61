import React, { useState } from 'react';
import './PaymentSecurity.css';

const PaymentSecurity = () => {
  const [activeTab, setActiveTab] = useState('methods');
  const [securityTips, setSecurityTips] = useState([
    { id: 1, tip: 'Never share your credit card PIN', read: true },
    { id: 2, tip: 'Check for HTTPS in website URL', read: true },
    { id: 3, tip: 'Use virtual credit cards for online payments', read: false },
    { id: 4, tip: 'Enable two-factor authentication', read: false }
  ]);

  const paymentMethods = [
    {
      method: 'Credit Cards',
      icons: ['💳', '🏦', '💵'],
      cards: ['Visa', 'MasterCard', 'American Express', 'Discover'],
      security: 'PCI DSS Compliant',
      fees: 'No additional fees'
    },
    {
      method: 'Digital Wallets',
      icons: ['📱', '💻', '⚡'],
      wallets: ['Apple Pay', 'Google Pay', 'Samsung Pay', 'PayPal'],
      security: 'Tokenized payments',
      fees: 'No fees for digital payments'
    },
    {
      method: 'Bank Transfers',
      icons: ['🏛️', '🔁', '💰'],
      types: ['Wire Transfer', 'ACH', 'Direct Debit'],
      security: 'Encrypted transfers',
      fees: 'Varies by bank'
    },
    {
      method: 'Cryptocurrency',
      icons: ['₿', '🔗', '⚡'],
      coins: ['Bitcoin', 'Ethereum', 'USDC'],
      security: 'Blockchain secured',
      fees: 'Network fees apply'
    }
  ];

  const securityFeatures = [
    {
      feature: 'PCI DSS Level 1',
      description: 'Highest level of payment security certification',
      icon: '🛡️'
    },
    {
      feature: '256-bit SSL Encryption',
      description: 'Military-grade encryption for all transactions',
      icon: '🔒'
    },
    {
      feature: 'Fraud Detection',
      description: 'AI-powered real-time fraud monitoring',
      icon: '🤖'
    },
    {
      feature: 'Tokenization',
      description: 'Card numbers replaced with secure tokens',
      icon: '🎫'
    },
    {
      feature: '3D Secure 2.0',
      description: 'Advanced authentication for online payments',
      icon: '✅'
    },
    {
      feature: 'Regular Audits',
      description: 'Monthly security audits and penetration testing',
      icon: '📋'
    }
  ];

  const toggleTipRead = (id) => {
    setSecurityTips(tips => 
      tips.map(tip => 
        tip.id === id ? { ...tip, read: !tip.read } : tip
      )
    );
  };

  return (
    <section className="payment-security" id="payments">
      <div className="container">
        <div className="payment-header">
          <div>
            <h2 className="section-title">Payment & Security</h2>
            <p className="section-subtitle">Safe and secure transactions guaranteed</p>
          </div>
          <div className="security-badge">
            <div className="badge-icon">🔒</div>
            <div>
              <h3>Secure Payment</h3>
              <p>Certified by SecurityTrust™</p>
            </div>
          </div>
        </div>

        <div className="payment-tabs">
          <button 
            className={`pay-tab ${activeTab === 'methods' ? 'active' : ''}`}
            onClick={() => setActiveTab('methods')}
          >
            Payment Methods
          </button>
          <button 
            className={`pay-tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            Security Features
          </button>
          <button 
            className={`pay-tab ${activeTab === 'privacy' ? 'active' : ''}`}
            onClick={() => setActiveTab('privacy')}
          >
            Privacy Policy
          </button>
          <button 
            className={`pay-tab ${activeTab === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveTab('faq')}
          >
            FAQ
          </button>
        </div>

        {activeTab === 'methods' && (
          <div className="methods-section">
            <div className="methods-grid">
              {paymentMethods.map((method, index) => (
                <div key={index} className="method-card">
                  <div className="method-header">
                    <div className="method-icons">
                      {method.icons.map((icon, idx) => (
                        <span key={idx} className="method-icon">{icon}</span>
                      ))}
                    </div>
                    <h3>{method.method}</h3>
                  </div>
                  <div className="method-details">
                    <div className="accepted-items">
                      <strong>Accepted:</strong>
                      <div className="items-list">
                        {method.cards && method.cards.map((card, idx) => (
                          <span key={idx} className="item-tag">{card}</span>
                        ))}
                        {method.wallets && method.wallets.map((wallet, idx) => (
                          <span key={idx} className="item-tag">{wallet}</span>
                        ))}
                        {method.types && method.types.map((type, idx) => (
                          <span key={idx} className="item-tag">{type}</span>
                        ))}
                        {method.coins && method.coins.map((coin, idx) => (
                          <span key={idx} className="item-tag">{coin}</span>
                        ))}
                      </div>
                    </div>
                    <div className="method-info">
                      <div className="info-item">
                        <span className="info-label">Security:</span>
                        <span className="info-value">{method.security}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Fees:</span>
                        <span className="info-value">{method.fees}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="currency-info">
              <h3>💱 Accepted Currencies</h3>
              <div className="currencies-grid">
                <div className="currency">
                  <span className="currency-symbol">$</span>
                  <span className="currency-name">US Dollar (USD)</span>
                </div>
                <div className="currency">
                  <span className="currency-symbol">€</span>
                  <span className="currency-name">Euro (EUR)</span>
                </div>
                <div className="currency">
                  <span className="currency-symbol">£</span>
                  <span className="currency-name">British Pound (GBP)</span>
                </div>
                <div className="currency">
                  <span className="currency-symbol">¥</span>
                  <span className="currency-name">Japanese Yen (JPY)</span>
                </div>
                <div className="currency">
                  <span className="currency-symbol">A$</span>
                  <span className="currency-name">Australian Dollar (AUD)</span>
                </div>
                <div className="currency">
                  <span className="currency-symbol">C$</span>
                  <span className="currency-name">Canadian Dollar (CAD)</span>
                </div>
              </div>
              <p className="exchange-note">* Exchange rates calculated at checkout. Dynamic currency conversion available.</p>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="security-section">
            <div className="security-certification">
              <div className="cert-card">
                <div className="cert-icon">🏆</div>
                <div className="cert-content">
                  <h3>PCI DSS Level 1 Certified</h3>
                  <p>Highest level of payment card industry security standard</p>
                  <button className="view-cert">View Certificate</button>
                </div>
              </div>
            </div>

            <div className="features-grid">
              {securityFeatures.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-content">
                    <h4>{feature.feature}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="security-tips">
              <h3>🔐 Security Tips for Guests</h3>
              <div className="tips-list">
                {securityTips.map(tip => (
                  <div 
                    key={tip.id} 
                    className={`tip-item ${tip.read ? 'read' : 'unread'}`}
                    onClick={() => toggleTipRead(tip.id)}
                  >
                    <div className="tip-status">
                      {tip.read ? '✓' : '!'}
                    </div>
                    <div className="tip-content">
                      <p>{tip.tip}</p>
                      <span className="tip-action">
                        {tip.read ? 'Mark as unread' : 'Mark as read'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="privacy-section">
            <div className="privacy-content">
              <h3>📄 Our Privacy Commitment</h3>
              <div className="privacy-points">
                <div className="privacy-point">
                  <div className="point-icon">🔏</div>
                  <div>
                    <h4>Data Protection</h4>
                    <p>Your personal and payment information is encrypted and stored securely.</p>
                  </div>
                </div>
                <div className="privacy-point">
                  <div className="point-icon">🚫</div>
                  <div>
                    <h4>No Data Selling</h4>
                    <p>We never sell or share your data with third parties for marketing.</p>
                  </div>
                </div>
                <div className="privacy-point">
                  <div className="point-icon">👁️</div>
                  <div>
                    <h4>Transparency</h4>
                    <p>Clear information about what data we collect and why.</p>
                  </div>
                </div>
                <div className="privacy-point">
                  <div className="point-icon">🗑️</div>
                  <div>
                    <h4>Right to Delete</h4>
                    <p>You can request deletion of your data at any time.</p>
                  </div>
                </div>
              </div>

              <div className="gdpr-compliance">
                <h4>🌍 GDPR Compliant</h4>
                <p>We comply with General Data Protection Regulation standards for all guests.</p>
                <button className="btn-outline">Download Privacy Policy</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="faq-section">
            <div className="faq-grid">
              <div className="faq-item">
                <h4>💳 Is it safe to enter my credit card online?</h4>
                <p>Yes, we use 256-bit SSL encryption and tokenization. Your card details are never stored on our servers.</p>
              </div>
              <div className="faq-item">
                <h4>💰 What is your refund policy?</h4>
                <p>Full refunds available 48 hours before check-in. Cancellation fees apply within 48 hours.</p>
              </div>
              <div className="faq-item">
                <h4>🔐 How do you protect against fraud?</h4>
                <p>We use AI-powered fraud detection, 3D Secure authentication, and regular security audits.</p>
              </div>
              <div className="faq-item">
                <h4>💱 Can I pay in my local currency?</h4>
                <p>Yes, we accept multiple currencies. Dynamic currency conversion available at checkout.</p>
              </div>
              <div className="faq-item">
                <h4>📱 Is mobile payment secure?</h4>
                <p>Mobile payments use tokenization and biometric authentication for enhanced security.</p>
              </div>
              <div className="faq-item">
                <h4>🚨 What if I notice fraudulent charges?</h4>
                <p>Contact our 24/7 security hotline immediately. We'll freeze payments and investigate.</p>
              </div>
            </div>
          </div>
        )}

        <div className="payment-cta">
          <div className="cta-content">
            <h3>Need Help with Payments?</h3>
            <p>Our payment security team is available 24/7 to assist you.</p>
          </div>
          <div className="cta-actions">
            <button className="btn-primary">Contact Security Team</button>
            <button className="btn-outline">Report Suspicious Activity</button>
          </div>
        </div>

        <div className="payment-partners">
          <h3>Trusted by Leading Financial Institutions</h3>
          <div className="partners-logos">
            <div className="logo">VISA</div>
            <div className="logo">MasterCard</div>
            <div className="logo">AMEX</div>
            <div className="logo">PayPal</div>
            <div className="logo">Stripe</div>
            <div className="logo">VeriSign</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentSecurity;