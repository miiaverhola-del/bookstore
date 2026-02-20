import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

function AddTodo(props) {
  const [open, setOpen] = useState(false);
  const [todo, setTodo] = useState({
    description: '',
    date: '',
    priority: ''
  });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const inputChanged = (event) => {
    setTodo({ ...todo, [event.target.name]: event.target.value });
  };

  const handleSave = () => {
    props.addTodo(todo);
    setTodo({ description: '', date: '', priority: '' });
    handleClose();
  };

  return (
    <>
      <Button variant="outlined" onClick={handleClickOpen}>
        Add todo
      </Button>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New todo</DialogTitle>

        <DialogContent>
          <TextField
            margin="dense"
            label="Description"
            name="description"
            fullWidth
            variant="standard"
            value={todo.description}
            onChange={inputChanged}
          />

          <TextField
            margin="dense"
            label="Date"
            name="date"
            fullWidth
            variant="standard"
            value={todo.date}
            onChange={inputChanged}
          />

          <TextField
            margin="dense"
            label="Priority"
            name="priority"
            fullWidth
            variant="standard"
            value={todo.priority}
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

export default AddTodo;
