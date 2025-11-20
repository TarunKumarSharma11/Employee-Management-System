import Createtask from "../Other/Createtask";
import Header from "../Other/Header";
import Alltask from "../Other/Alltask";

function Admin({data,logout}){
    // console.log(data)
    return (
        <>
            <Header data={data.Admin[0]} logout={logout} />
            <Createtask />
            <Alltask Employees={data.Employees}/>
        </>
    )
}
export default Admin;