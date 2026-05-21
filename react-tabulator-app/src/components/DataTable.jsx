import { useEffect, useRef } from 'react';
import { TabulatorFull as Tabulator } from 'tabulator-tables';
import 'tabulator-tables/dist/css/tabulator_midnight.css';

// Sample data for the table
const sampleData = [
  { id: 1, name: "John Doe", age: 25, email: "john@example.com", role: "Developer" },
  { id: 2, name: "Jane Smith", age: 30, email: "jane@example.com", role: "Designer" },
  { id: 3, name: "Bob Johnson", age: 35, email: "bob@example.com", role: "Manager" },
  { id: 4, name: "Alice Brown", age: 28, email: "alice@example.com", role: "Developer" },
  { id: 5, name: "Charlie Wilson", age: 32, email: "charlie@example.com", role: "Tester" },
  { id: 6, name: "Diana Lee", age: 27, email: "diana@example.com", role: "Designer" },
  { id: 7, name: "Eve Davis", age: 29, email: "eve@example.com", role: "Developer" },
  { id: 8, name: "Frank Miller", age: 40, email: "frank@example.com", role: "Director" },
  { id: 9, name: "Grace Taylor", age: 26, email: "grace@example.com", role: "Intern" },
  { id: 10, name: "Henry Anderson", age: 33, email: "henry@example.com", role: "Manager" },
];

// Define table columns
const columns = [
  { title: "ID", field: "id", width: 60, headerFilter: true },
  { title: "Name", field: "name", width: 150, headerFilter: true },
  { title: "Age", field: "age", width: 80, headerFilter: true, sorter: "number" },
  { title: "Email", field: "email", width: 200, headerFilter: true },
  { 
    title: "Role", 
    field: "role", 
    width: 120, 
    headerFilter: true,
    editor: "select",
    editorParams: {
      values: ["Developer", "Designer", "Manager", "Tester", "Director", "Intern"]
    }
  },
  {
    title: "Actions",
    field: "actions",
    width: 120,
    formatter: function(cell) {
      return `<button class="edit-btn" data-id="${cell.getData().id}">Edit</button>`;
    },
    cellClick: function(e, cell) {
      const data = cell.getData();
      alert(`Editing user: ${data.name}`);
    }
  }
];

function DataTable() {
  const tableRef = useRef(null);
  const tabulatorInstance = useRef(null);

  useEffect(() => {
    // Initialize Tabulator
    if (tableRef.current) {
      tabulatorInstance.current = new Tabulator(tableRef.current, {
        data: sampleData,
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
      });
    }

    // Cleanup on unmount
    return () => {
      if (tabulatorInstance.current) {
        tabulatorInstance.current.destroy();
      }
    };
  }, []);

  // Function to add new row
  const addNewRow = () => {
    if (tabulatorInstance.current) {
      const newRow = {
        id: Date.now(),
        name: "New User",
        age: 25,
        email: "newuser@example.com",
        role: "Intern"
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

  return (
    <div className="data-table-container">
      <h1>React Tabulator Data Table</h1>
      
      <div className="table-controls">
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
          <li>✅ Sorting (click on column headers)</li>
          <li>✅ Filtering (use input fields in headers)</li>
          <li>✅ Pagination (5 rows per page)</li>
          <li>✅ Row Selection (click on a row)</li>
          <li>✅ Movable Columns (drag column headers)</li>
          <li>✅ Editable Role Column (click on role cells)</li>
          <li>✅ Export to CSV</li>
        </ul>
      </div>
    </div>
  );
}

export default DataTable;
