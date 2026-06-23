import React from 'react';

const PayslipCard = ({ data }) => {
  // Helper to find key by substring (handles \r\n and combined Khmer/Chinese headers)
  const getValue = (dataObj, keywords) => {
    if (!dataObj) return null;
    const key = Object.keys(dataObj).find(k => 
      keywords.some(keyword => k.toLowerCase().includes(keyword.toLowerCase()))
    );
    return key ? dataObj[key] : null;
  };

  // Use fallbacks in case some fields are missing
  const id = getValue(data, ['អត្តលេខ', 'លេខ', 'id', '工号']) || '-';
  const name = getValue(data, ['ឈ្មោះ', 'name', '姓名']) || 'មិនស្គាល់ឈ្មោះ';
  
  // Format numbers nicely if possible, or just display raw
  const usdRaw = getValue(data, ['ដុល្លា', 'usd', '美金']) || 0;
  const rielRaw = getValue(data, ['រៀល', 'riel', '柬币']) || 0;

  const formattedUSD = typeof usdRaw === 'number' ? `$${usdRaw.toFixed(2)}` : usdRaw;
  const formattedRiel = typeof rielRaw === 'number' ? `៛${rielRaw.toLocaleString()}` : rielRaw;

  return (
    <div className="payslip-cut-box">
      <div className="payslip-card">
        <div className="card-header">
          <span className="card-id">ID: {id}</span>
        </div>
        
        <div className="card-body">
          <div className="amount-row" style={{ marginBottom: '0.25rem' }}>
            <span className="amount-label">ឈ្មោះ:</span>
            <span className="card-name">{name}</span>
          </div>

          <div className="amount-row">
            <span className="amount-label">ប្រាក់ដុល្លា:</span>
            <span className="amount-value amount-usd">{formattedUSD}</span>
          </div>

          <div className="amount-row">
            <span className="amount-label">ប្រាក់រៀល:</span>
            <span className="amount-value">{formattedRiel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayslipCard;
