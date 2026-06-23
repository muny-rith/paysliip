const XLSX = require('xlsx');

const workbook = XLSX.readFile('../requirements/ស៊ីម៉ោង​ (01--07 JUN-2026).xlsx');
const firstSheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[firstSheetName];

const data = XLSX.utils.sheet_to_json(worksheet, { range: 5 });
console.log("JSON DATA with range: 5 (first 2 rows):");
console.log(data.slice(0, 2));
