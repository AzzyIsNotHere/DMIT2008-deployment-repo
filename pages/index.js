// MUI Container
// MUI Grid
  // Title with typography, says "our to-do list"


import { useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete'

const RANDOM_TODOS = [
  'create the list in mui',
  'get the text and update state',
  'make sure we understand lists'
]
export default function Home() {
  const [todoText, setTodoText] = useState("");
  const [todoListItems, setTodoListItems] = useState(RANDOM_TODOS);

  const textFieldHandler = (event) => {
    setTodoText(event.target.value)
  }

  // add an event listener on the click of the button
  const addTodoToList = (event) => {
    event.preventDefault()

    const tempTodos = [
      ...todoListItems,
      todoText
    ]

    setTodoListItems(tempTodos);
    setTodoText('')
  }

  const removeTodo = (index) => {
    console.log('removeTodo '+ index);
    let tempTodos = [...todoListItems];
    tempTodos.splice(index, 1);
    console.log(tempTodos);
    setTodoListItems(tempTodos);
  }

  return (
    <div>
      <Container>
        <form onSubmit={addTodoToList}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography variant={"h2"}>
                Our To-Do List
              </Typography>
            </Grid>
            <Grid size={10}>
              <TextField id="todo-input" label="What are you going to do?" variant="outlined" fullWidth onChange={textFieldHandler} color='secondary' value={todoText}/>
            </Grid>
            <Grid size={10}>
              <Button variant="contained" type='submit'>
                Add ToDo
              </Button>
            </Grid>
            <Grid size={12}>
              <List>
                {todoListItems.map((todo, index) => {
                  return <ListItem
                    key={index}
                    secondaryAction={
                      <IconButton
                       edge="end"
                       color='error'
                       onClick={() => {
                        removeTodo(index)
                       }}>
                        <DeleteIcon />
                      </IconButton>}>
                    <ListItemText
                      primary={todo}
                      secondary={`item at index ${index}`}/>
          
                  </ListItem>
                })}
              </List>
            </Grid>
          </Grid>
        </form>
      </Container>
    </div>
  );
}
