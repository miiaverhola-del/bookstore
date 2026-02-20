import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

function AddBook({ addBook }) {
  const [open, setOpen] = useState(false);
  const [book, setBook] = useState({
    title: '',
    author: '',
    year: '',
    isbn: '',
    price: ''
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const inputChanged = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    addBook(book);
    setBook({ title: '', author: '', year: '', isbn: '', price: '' });
    handleClose();
  };

  return (
    <>
      <Button variant="outlined" onClick={handleOpen}>
        Add book
      </Button>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New book</DialogTitle>

        <DialogContent>
          <TextField
            margin="dense"
            label="Title"
            name="title"
            fullWidth
            variant="standard"
            value={book.title}
            onChange={inputChanged}
          />

          <TextField
            margin="dense"
            label="Author"
            name="author"
            fullWidth
            variant="standard"
            value={book.author}
            onChange={inputChanged}
          />

          <TextField
            margin="dense"
            label="Year"
            name="year"
            fullWidth
            variant="standard"
            value={book.year}
            onChange={inputChanged}
          />

          <TextField
            margin="dense"
            label="ISBN"
            name="isbn"
            fullWidth
            variant="standard"
            value={book.isbn}
            onChange={inputChanged}
          />

          <TextField
            margin="dense"
            label="Price"
            name="price"
            fullWidth
            variant="standard"
            value={book.price}
            onChange={inputChanged}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddBook;
