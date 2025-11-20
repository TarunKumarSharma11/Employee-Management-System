const CompleteTask=({task})=>{
    return(
        <div className="tasklist">
            <div>
                <h4>{task.category}</h4>
                <h4>{task.date}</h4>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <button>Completed</button>
            </div>       
        </div>
    )
    }
    export default CompleteTask;