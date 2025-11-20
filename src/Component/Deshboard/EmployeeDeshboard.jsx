import Header from "../Other/Header";
import Tasklist from "../Tasklist/Tasklist";
import TaskNumber from "../Other/TaskNumber";

function EmployeeDesboard({data,logout})
{
    return(
        <>
        <Header data={data} logout={logout}/>
        <TaskNumber data={data}/>
        <Tasklist data={data}/>
        </>
    )
}
export default EmployeeDesboard;