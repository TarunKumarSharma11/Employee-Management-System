import { useContext, useEffect, useState } from "react";
import Login from "./Component/Auth/Login"
import Admin from "./Component/Deshboard/Admin";
import EmployeeDesboard from "./Component/Deshboard/EmployeeDeshboard";
import { Contxt } from "./Context/Context";
import { setLocalStorage } from "./Utils/LocalStorage";
function App()
{ 
  const [user,setuser]=useState()
  const [loginEmployee,setLoginEmployee]=useState()
  const {userData}=useContext(Contxt);
  const handleLogin=(email,password)=>{
   if(email==="admin@example.com" && password==="123")
      {
        setuser("Admin")        
      }
      else if(userData)
      {
        if(userData.Employees.find((e)=>e.email===email))
        {
          setuser("Employee");
          setLoginEmployee(userData.Employees.find((e)=>e.email===email));
        }
        else{
          alert("invalide cridencial")
        }
      }
    else{
      alert("invalide cridencial")
    }
  }
  // setLocalStorage()
  function logout()
  {
    setuser()
  }
  return(
    <>
      {!user && <Login handleLogin={handleLogin}/>}
      {user==="Employee" && <EmployeeDesboard data={loginEmployee} logout={logout}/>}
      {user==="Admin"&&<Admin data={userData} logout={logout}/>}
    </>
  )
}
export default App;