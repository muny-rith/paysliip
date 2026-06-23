import React, { useCallback, useState } from 'react';
import * as XLSX from 'xlsx';
import { UploadCloud } from 'lucide-react';

const FileUpload = ({ onDataLoaded }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);

  const processFile = (file) => {
    setError(null);
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Assume the first sheet is the one we want
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // Read raw to find the header row dynamically
        const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        let headerRowIndex = 0;
        
        for (let i = 0; i < Math.min(20, rawData.length); i++) {
          const row = rawData[i];
          // Look for common keywords in headers to detect the header row
          if (row && row.some(cell => typeof cell === 'string' && (cell.includes('ឈ្មោះ') || cell.includes('姓名') || cell.includes('ID') || cell.includes('លេខ')))) {
            headerRowIndex = i;
            break;
          }
        }
        
        // Convert sheet to JSON starting from the detected header row
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { range: headerRowIndex });
        
        if (jsonData && jsonData.length > 0) {
          onDataLoaded(jsonData);
        } else {
          setError('File is empty or no valid data could be parsed.');
        }
      } catch (err) {
        console.error("Error parsing file:", err);
        setError('Error reading the Excel file. Make sure it is a valid .xlsx or .xls file.');
      }
    };
    
    reader.onerror = () => {
      setError('Error reading file from system.');
    };
    
    reader.readAsArrayBuffer(file);
  };

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      processFile(file);
    }
  }, []);

  const onFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      processFile(file);
    }
  };

  return (
    <div 
      className={`upload-zone ${isDragging ? 'drag-active' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => document.getElementById('file-upload').click()}
    >
      <input 
        type="file" 
        id="file-upload" 
        accept=".xlsx, .xls" 
        style={{ display: 'none' }} 
        onChange={onFileChange}
      />
      <UploadCloud size={48} className="upload-icon" />
      <h3 className="upload-text">Click or Drag & Drop your Excel file here</h3>
      <p className="upload-hint">Supports .xlsx and .xls formats</p>
      
      {error && <p style={{ color: '#ef4444', marginTop: '1rem', fontWeight: 500 }}>{error}</p>}
    </div>
  );
};

export default FileUpload;
