import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
// import Grid from "@mui/material/Unstable_Grid2";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

// ICONS
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";

import { ToastContext } from "./context/ToastContext";

// Components
import Todo from "./Todo";

// OTHERS
import {useState,useEffect} from 'react';
import { v4 as uuidv4 } from "uuid";
import { TodosContext } from "./context/TodosContext";
export default function Todolist() {
  const{todos , settodos}=React.useContext(TodosContext);
  const {showSnackBar} = React.useContext(ToastContext);

  const[inputtitle,settitle]=useState('');
  const [displayType, setDisplayType] = useState("all");
  console.log("rendering todolist");
  const completedTodos = React.useMemo(()=>{
    return todos.filter((t) =>{
      console.log("checking completed todos");
     return t.isCompleted
    });
    }, [todos]);
  const nonCompletedTodos = React.useMemo(()=>{
    return todos.filter((t) =>{
      console.log("checking non-completed todos");
     return !t.isCompleted
    });
    }, [todos]);
  let newTodos= todos;
  if( displayType === "completed") {
    newTodos = completedTodos;
  }else if (displayType === "non-completed") {
    newTodos = nonCompletedTodos;
  } 

  const todosJsx = newTodos.map((t) => {
    return <Todo key={t.id} todo={t}  />;
  });
  function changeType(e){
    setDisplayType(e.target.value);
  }
  useEffect(() => {
    console.log("calling use effect");
    const storageTodos = JSON.parse(localStorage.getItem("todos"));
    settodos(storageTodos);
  }, []);

  function hanleAdd(){
    const newadd=
      {
    id: uuidv4(),
    title:inputtitle,
    details:'',
    isCompleted: false,
  };
    
    const updateTodo=[...todos,newadd];
    settodos(updateTodo);
    localStorage.setItem('todos',JSON.stringify(updateTodo));
    settitle('');
    showSnackBar("تمت إضافة المهمة بنجاح");
  }
  return (
    <Container maxWidth="sm">
      <Card sx={{ minWidth: 275 }} style={{ maxHeight: "80vh" , overflow:"scroll" }}>
        <CardContent>
          <Typography variant="h2" style={{ fontWeight: "bold" }}>
            مهامي
          </Typography>
          <Divider />

          {/* FILTER BUTTONS */}
          <ToggleButtonGroup
            style={{ direction: "ltr", marginTop: "30px" }}
            value={displayType}
            onChange={changeType}
            exclusive
            // onChange={handleAlignment}
            aria-label="text alignment"
          >
            <ToggleButton value="non-completed">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {/* ==== FILTER BUTTON ==== */}

          {/* ALL TODOS */}
          {todosJsx}
          {/* === ALL TODOS === */}

          {/* INPUT + ADD BUTTON */}
          <Grid container style={{ marginTop: "20px" }} spacing={2}>
            <Grid
              xs={8}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <TextField
                style={{ width: "100%" }}
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                value={inputtitle}
                onChange={(e)=>{
                  settitle(e.target.value);
                }}
              />
            </Grid>

            <Grid
              xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <Button
                style={{ width: "100%", height: "100%" }}
                variant="contained"
                onClick={hanleAdd}
                disabled={inputtitle.length === 0}
              >
                إضافة
              </Button>
            </Grid>
          </Grid>
          {/*== INPUT + ADD BUTTON ==*/}
        </CardContent>
      </Card>
    </Container>
  );
}