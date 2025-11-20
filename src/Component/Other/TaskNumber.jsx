const TaskNumber = ({data}) => {
    return (
        <div className="tasknumber">
            <div className="tasknumber1">
                <h1 className="taskbarheading">{data.taskCount.newTask}</h1>
                <h2 className="taskbarheading">New Task</h2>
            </div>
            <div className="tasknumber2" >
                <h1 className="taskbarheading">{data.taskCount.active}</h1>
                <h2 className="taskbarheading">Accept Task</h2>
            </div>
            <div className="tasknumber3">
                <h1 className="taskbarheading">{data.taskCount.completed}</h1>
                <h2 className="taskbarheading">Complete Task</h2>
            </div>
            <div className="tasknumber4">
                <h1 className="taskbarheading">{data.taskCount.failed}</h1>
                <h2 className="taskbarheading">Reject Task</h2>
            </div>
        </div >
    )
}
export default TaskNumber;