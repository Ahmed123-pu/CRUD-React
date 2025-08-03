import logo from "./logo.svg";
import "./App.css";
import Todolist from "./Components/Todolist";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import {useState} from 'react';
import { v4 as uuidv4 } from "uuid";
import { TodosContext } from "./Components/context/TodosContext";
import MySnackBar from "./Components/MySnackBar";
import { ToastContext } from './Components/context/ToastContext';
const intial = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تيسمبتيس يتسبميتس بيمستب",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تيسمبتيس يتسبميتس بيمستب",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تيسمبتيس يتسبميتس بيمستب",
    isCompleted: false,
  },
];

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#dd2c00",
    },
    
  },
});

function App() {
  const[todos,settodos]=useState(intial);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  function showSnackBar(message) {
    setOpen(true);
    setMessage(message);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
  return (
    <ThemeProvider theme={theme}>
      <ToastContext.Provider value={{ showSnackBar }}>
        
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#191b1f",
          height: "100vh",
          direction: "rtl",
        }}
      >
        <MySnackBar open={open} message={message}/>
        <TodosContext.Provider value={{ todos , settodos }}>
        <Todolist />
        </TodosContext.Provider>
      </div>
      </ToastContext.Provider>
    </ThemeProvider>
  );
}

export default App;