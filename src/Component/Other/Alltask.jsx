const Alltask=({Employees})=>
{
    // console.log(Employees)
    return(
        <div className="Alltask">
            <div className="alltaskdiv1">
                <h3>Name</h3>
                <h3>NewTask</h3>
                <h3>AcceptTask</h3>
                <h3>CompleteTask</h3>
                <h3>FailedTask</h3>
            </div>
            {Employees.map((emp,ind)=>
            <div key={ind} className="alltaskdiv2">
                <h3>{emp.firstname}</h3>
                <h3>{emp.taskCount.newTask}</h3>
                <h3>{emp.taskCount.active}</h3>
                <h3>{emp.taskCount.completed}</h3>
                <h3>{emp.taskCount.failed}</h3>
            </div>)}
        </div>
    )
}
export default Alltask;