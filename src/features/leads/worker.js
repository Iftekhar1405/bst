// Lead import worker
import { formatDate } from 'date-fns';
import forEach from 'lodash/forEach';
import * as XLSX from 'xlsx';

self.onmessage = (e) => {
  const { binary, name } = e.data;
  const ext = name.split('.').pop()?.toLowerCase();

  try {
    if (!['xlsx', 'xls', 'csv'].includes(ext || '')) {
      self.postMessage({ success: false, error: 'Invalid file type. Please upload XLSX, XLS, or CSV file.' });
      return;
    }

    const workbook = XLSX.read(binary, { type: 'binary', cellDates: true, dateNF: 'dd-mm-yyyy' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Parse as 2D array (header: 1)
    let arrayData = XLSX.utils.sheet_to_json(worksheet, { header: 1, raw: true });

    if (arrayData.length < 2) {
      self.postMessage({
        success: false,
        error: 'The file must contain headers and at least one row of data.'
      });
      return;
    }

    const headers = arrayData[0];
    const rows = arrayData.slice(1);

    // Build row objects
    const structuredData = rows.map((row) => {
      const rowObj = {};
      headers.forEach((header, idx) => {
        rowObj[header] = row[idx];
      });
      return rowObj;
    });

    // Also get column names from default object parsing
    const objectData = XLSX.utils.sheet_to_json(worksheet);
    const columns = Object.keys(objectData[0] || {});

    // Format dates to IST
    function toIST(date) {
      const offset = 5.5 * 60 * 60 * 1000; // IST offset in ms
      return new Date(date.getTime() + offset);
    }

    const formattedObjectData = objectData.map(row => {
      const newRow = {};
      forEach(row, (cell, key) => {
        // Try to format if it's a date string
        if (typeof cell === 'object' && cell instanceof Date) {
          newRow[key] = formatDate(toIST(cell), 'dd-MM-yyyy');
        } else {
          newRow[key] = cell;
        }
      });
      return newRow;
    });

    self.postMessage({
      success: true,
      headers,
      rows,
      structuredData,
      sheetData: formattedObjectData,
      columns
    });

  } catch (err) {
    self.postMessage({ success: false, error: err.message || 'Parsing failed' });
  }
};
