
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
// import Grid from "@mui/material/Unstable_Grid2";
import Grid from "@mui/material/Grid";

// ICONS
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import { useContext, useState } from "react";
import { TodosContext } from "./context/TodosContext";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

import { ToastContext } from "./context/ToastContext";


export default function Todo({todo}) {
  const[showDialog,setshowDialog]=useState(false);
  const[showUpdateDialog,setshowUpdateDialog]=useState(false);
  const[itemUpdate,setitemUpdate]=useState({title:todo.title,details:todo.details});
  const {todos,settodos}=useContext(TodosContext);
  const {showSnackBar} = useContext(ToastContext);
  function handleiconclick(){
    const newtotdo=todos.map((t)=>{
      if(t.id===todo.id){
        t.isCompleted=!t.isCompleted;
      }
      return t;
    })
    settodos(newtotdo);
    localStorage.setItem("todos", JSON.stringify(newtotdo));
    showSnackBar("تم تحديث حالة المهمة بنجاح");
  }
  function handleshow(){
    setshowDialog(true)
  }
  function handleclose(){
    setshowDialog(false)
  }
  function handleshowupdate(){
    setshowUpdateDialog(true)
  }
  function handlecloseupdate(){
    setshowUpdateDialog(false)
  }
  function handleConfirmUpdate(){
    const newupdate=todos.map((t)=>{
      if(t.id===todo.id){
        return {...t,title:itemUpdate.title,details:itemUpdate.details};
      }else{
        return t;
      }
    })
     settodos(newupdate);
    setshowUpdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(newupdate));
    showSnackBar("تم تحديث المهمة بنجاح");
  }
  function handleDelete(){
    const newitem=todos.filter((t)=>{
      return t.id!=todo.id;
    })
    settodos(newitem);
    localStorage.setItem("todos", JSON.stringify(newitem));
    showSnackBar("تم حذف المهمة بنجاح");
  }
  return (
    <>
    <Dialog style={{ direction: "rtl" }}
        open={showDialog}
        onClose={handleclose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متاكد من رغبتك في حذف المهمه؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع من الحذف بعد اتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleclose}>اغلاق</Button>
          <Button autoFocus onClick={handleDelete}>
            نعم. قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
    <Dialog style={{ direction: "rtl" }}
        open={showUpdateDialog}
        onClose={handlecloseupdate}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          تعديل المهمه
        </DialogTitle>
        <TextField
            autoFocus
            margin="dense"
            id="name"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
            value={itemUpdate.title}
            onChange={(e) => {
              setitemUpdate({ ...itemUpdate, title: e.target.value });
            }}
          />
         <TextField
            autoFocus
            margin="dense"
            id="name"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={itemUpdate.details}
            onChange={(e) => {
              setitemUpdate({ ...itemUpdate, details: e.target.value });
            }}
          />
        <DialogActions>
          <Button onClick={handlecloseupdate}>اغلاق</Button>
          <Button autoFocus onClick={handleConfirmUpdate}>
              تأكيد
          </Button>
        </DialogActions>
      </Dialog>
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: 5,
        }}
      >
        <CardContent >
          <Grid container spacing={2}>
            <Grid xs={8}>
              <Typography variant="h5" sx={{ textAlign: "right" , textDecoration: todo.isCompleted?"line-through":"none"}}>
                {todo.title}
              </Typography>

              <Typography variant="h6" sx={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>

            {/* ACTION BUTTONS */}
            <Grid
              xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <IconButton
              onClick={()=>{
                handleiconclick();
              }}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: todo.isCompleted?"white":"#8bc34a",
                  background: todo.isCompleted?"#8bc34a":"white",
                  border: "solid #8bc34a 3px",
                }}
              >
                <CheckIcon />
              </IconButton>

              <IconButton
                onClick={handleshowupdate}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid #1769aa 3px",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>

              <IconButton
                onClick={handleshow}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 3px",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
            {/*== ACTION BUTTONS ==*/}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
