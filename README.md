# React Tabulator Data Table

A web application built with React and Tabulator to display interactive data tables.

## Features

- ✅ **Sorting** - Click on column headers to sort data
- ✅ **Filtering** - Use input fields in headers to filter data
- ✅ **Pagination** - 5 rows per page with navigation controls
- ✅ **Row Selection** - Click on a row to select it
- ✅ **Movable Columns** - Drag column headers to reorder
- ✅ **Editable Cells** - Role column is editable with dropdown
- ✅ **Export to CSV** - Download table data as CSV file
- ✅ **Add Rows** - Dynamically add new rows to the table
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Modern UI** - Beautiful gradient styling

## Project Structure

```
react-tabulator-app/
├── src/
│   ├── components/
│   │   └── DataTable.jsx    # Main Tabulator component
│   ├── App.jsx              # Main application component
│   ├── App.css              # Application styles
│   └── main.jsx             # Entry point
├── package.json
└── vite.config.js
```

## Installation

```bash
cd react-tabulator-app
npm install
```

## Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

Build for production:

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Technologies Used

- **React** - Frontend framework
- **Vite** - Build tool and dev server
- **Tabulator Tables** - Interactive table library
- **CSS3** - Custom styling with gradients and animations

## Component API

### DataTable Component

The main component that renders the Tabulator table with the following features:

#### Props
None currently - uses internal sample data

#### Methods
- `addNewRow()` - Adds a new row with default values
- `exportToCSV()` - Exports current table data to CSV file
- `getSelectedRows()` - Returns array of selected row data

#### Data Structure
Each row contains:
- `id` - Unique identifier
- `name` - User's full name
- `age` - User's age (number)
- `email` - User's email address
- `role` - User's role (editable dropdown)

## Customization

### Changing Data Source

Replace the `sampleData` array in `DataTable.jsx` with your own data or fetch from an API:

```javascript
useEffect(() => {
  fetchData().then(data => {
    if (tabulatorInstance.current) {
      tabulatorInstance.current.setData(data);
    }
  });
}, []);
```

### Modifying Columns

Edit the `columns` array to customize table columns:

```javascript
const columns = [
  { title: "Column Name", field: "fieldName", width: 100 },
  // Add more columns...
];
```

### Styling

Modify `App.css` to change colors, fonts, and layout.

## License

MIT
