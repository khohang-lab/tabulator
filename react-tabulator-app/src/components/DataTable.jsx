import { useEffect, useRef, useState } from 'react';
import { TabulatorFull as Tabulator } from 'tabulator-tables';
import 'tabulator-tables/dist/css/tabulator_midnight.css';

// API URL configuration - Replace with your actual API endpoint
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Define table columns
const columns = [
  { title: "ID", field: "id", width: 60, headerFilter: true },
  { title: "Name", field: "name", width: 150, headerFilter: true },
  { title: "Email", field: "email", width: 200, headerFilter: true },
  { title: "Username", field: "username", width: 120, headerFilter: true },
  { 
    title: "Website", 
    field: "website", 
    width: 150, 
    headerFilter: true,
    formatter: "link",
    formatterParams: {
      urlPrefix: "http://",
      target: "_blank"
    }
  },
  {
    title: "Actions",
    field: "actions",
    width: 120,
    formatter: function(cell) {
      return `<button class="edit-btn" data-id="${cell.getData().id}">View</button>`;
    },
    cellClick: function(e, cell) {
      const data = cell.getData();
      alert(`Viewing user: ${data.name}\nEmail: ${data.email}`);
    }
  }
];

function DataTable() {
  const tableRef = useRef(null);
  const tabulatorInstance = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tableData, setTableData] = useState([]);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setTableData(data);
        
        // Update table data if instance exists
        if (tabulatorInstance.current) {
          tabulatorInstance.current.replaceData(data);
        }
      } catch (err) {
        setError(err.message);
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Initialize Tabulator once on mount
  useEffect(() => {
    if (tableRef.current) {
      // Initialize Tabulator with empty data first
      tabulatorInstance.current = new Tabulator(tableRef.current, {
        data: [],
        columns: columns,
        layout: "fitColumns",
        pagination: true,
        paginationSize: 5,
        movableColumns: true,
        resizableRows: true,
        selectableRows: 1,
        headerFilterLiveFilter: true,
        initialSort: [{ column: "id", dir: "asc" }],
        rowClick: function(e, row) {
          console.log("Row clicked:", row.getData());
        },
        dataLoaded: function(data) {
          console.log("Data loaded successfully:", data.length, "rows");
        },
        dataLoading: function(data) {
          console.log("Data loading...");
        }
      });

      // Load initial data if available
      if (tableData.length > 0) {
        tabulatorInstance.current.replaceData(tableData);
      }
    }

    // Cleanup on unmount
    return () => {
      if (tabulatorInstance.current) {
        tabulatorInstance.current.destroy();
        tabulatorInstance.current = null;
      }
    };
  }, []); // Empty dependency array - only run once on mount

  // Function to add new row
  const addNewRow = () => {
    if (tabulatorInstance.current) {
      const newRow = {
        id: Date.now(),
        name: "New User",
        username: "newuser",
        email: "newuser@example.com",
        website: "newuser.com"
      };
      tabulatorInstance.current.addData([newRow]);
    }
  };

  // Function to export data to CSV
  const exportToCSV = () => {
    if (tabulatorInstance.current) {
      tabulatorInstance.current.download("csv", "table_data.csv");
    }
  };

  // Function to get selected rows
  const getSelectedRows = () => {
    if (tabulatorInstance.current) {
      const selected = tabulatorInstance.current.getSelectedData();
      console.log("Selected rows:", selected);
      alert(`Selected ${selected.length} row(s). Check console for details.`);
    }
  };

  // Function to refresh data from API
  const refreshData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setTableData(data);
      
      if (tabulatorInstance.current) {
        tabulatorInstance.current.replaceData(data);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error refreshing data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="data-table-container">
      <h1>React Tabulator Data Table (API)</h1>
      
      <div className="status-bar">
        {loading && <span className="loading">⏳ Loading...</span>}
        {error && <span className="error">❌ Error: {error}</span>}
        {!loading && !error && tableData.length > 0 && (
          <span className="success">✅ Loaded {tableData.length} records</span>
        )}
      </div>
      
      <div className="table-controls">
        <button onClick={refreshData} className="control-btn" disabled={loading}>
          🔄 Refresh Data
        </button>
        <button onClick={addNewRow} className="control-btn">
          ➕ Add Row
        </button>
        <button onClick={exportToCSV} className="control-btn">
          📥 Export CSV
        </button>
        <button onClick={getSelectedRows} className="control-btn">
          📋 Get Selected
        </button>
      </div>

      <div ref={tableRef} className="tabulator-table"></div>
      
      <div className="info-section">
        <h3>Features:</h3>
        <ul>
          <li>✅ Load data from API (JSONPlaceholder)</li>
          <li>✅ Sorting (click on column headers)</li>
          <li>✅ Filtering (use input fields in headers)</li>
          <li>✅ Pagination (5 rows per page)</li>
          <li>✅ Row Selection (click on a row)</li>
          <li>✅ Movable Columns (drag column headers)</li>
          <li>✅ Export to CSV</li>
          <li>✅ Refresh Data button</li>
        </ul>
        <p><strong>Note:</strong> You can change the API URL by modifying the <code>API_URL</code> constant at the top of the file.</p>
      </div>
    </div>
  );
}

export default DataTable;
