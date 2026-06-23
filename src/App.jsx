import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import PayslipCard from './components/PayslipCard';
import { Printer, RefreshCcw } from 'lucide-react';

function App() {
  const [payslips, setPayslips] = useState([]);

  const handleDataLoaded = (data) => {
    setPayslips(data);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setPayslips([]);
  };

  return (
    <div className="app-container">
      <div className="header no-print">
        <h1>Payslip Generator</h1>
        <p>Import your Excel file and print beautiful payslips instantly.</p>
      </div>

      {payslips.length === 0 ? (
        <div className="no-print">
          <FileUpload onDataLoaded={handleDataLoaded} />
        </div>
      ) : (
        <>
          <div className="actions-bar no-print">
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                Preview: {payslips.length} Payslips Generated
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Layout automatically formats to 15 per A4 page.
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={handleReset}
                className="btn-primary"
                style={{ background: 'var(--surface)', color: 'var(--text-main)', border: '1px solid var(--border)' }}
              >
                <RefreshCcw size={20} /> Start Over
              </button>
              <button 
                onClick={handlePrint}
                className="btn-primary"
              >
                <Printer size={20} /> Print to PDF
              </button>
            </div>
          </div>

          <div className="payslip-grid">
            {payslips.map((payslip, index) => (
              <PayslipCard key={index} data={payslip} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
