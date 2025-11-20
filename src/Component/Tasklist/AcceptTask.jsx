const AcceptTask=({task})=>{
return(
    <div className="tasklist">
        <div className="accept">
                <h4>{task.category}</h4>
                <h4>{task.date}</h4>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <button>Completed task</button>
                <button>Failed task</button>
        </div>       
    </div>
)}
export default AcceptTask;