import { useState, useEffect } from 'react';
import './App.css';

// MUI
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

// ag-grid
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-material.css';

// AddBook component
import AddBook from './AddBook';

// Rekisteröidään ag-grid moduulit
ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  const [books, setBooks] = useState([]);

  // ⭐ Sarakkeet
  const [colDefs] = useState([
    { field: 'title', sortable: true, filter: true },
    { field: 'author', sortable: true, filter: true },
    { field: 'year', sortable: true, filter: true },
    { field: 'isbn', sortable: true, filter: true },
    { field: 'price', sortable: true, filter: true },
    {
      headerName: 'Delete',
      cellRenderer: (params) => (
        <Button
          variant="outlined"
          color="error"
          onClick={() => deleteBook(params.data.id)}
        >
          Delete
        </Button>
      )
    }
  ]);

  // ⭐ Hae kirjat Firebase REST API:sta
  const fetchBooks = () => {
    fetch('https://bookstore-fc412-default-rtdb.firebaseio.com/books.json')
      .then(res => res.json())
      .then(data => {
        if (data) {
          const items = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          setBooks(items);
        } else {
          setBooks([]);
        }
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ⭐ Lisää kirja Firebaseen
  const addBook = (newBook) => {
    fetch('https://bookstore-fc412-default-rtdb.firebaseio.com/books.json', {
      method: 'POST',
      body: JSON.stringify(newBook)
    })
      .then(() => fetchBooks())
      .catch(err => console.error(err));
  };

  // ⭐ Poista kirja Firebase REST API:lla
  const deleteBook = (id) => {
    fetch(`https://bookstore-fc412-default-rtdb.firebaseio.com/books/${id}.json`, {
      method: 'DELETE'
    })
      .then(() => fetchBooks())
      .catch(err => console.error(err));
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Bookstore</Typography>
        </Toolbar>
      </AppBar>

      <div style={{ margin: 20 }}>
        <AddBook addBook={addBook} />
      </div>

      <div
        className="ag-theme-material"
        style={{ height: 500, width: 900, margin: 'auto' }}
      >
        <AgGridReact
          rowData={books}
          columnDefs={colDefs}
        />
      </div>
    </>
  );
}

export default App;


