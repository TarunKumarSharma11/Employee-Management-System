import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import FaildTask from "./FaildTask";
import NewTask from "./NewTask";

function Tasklist({data}){
    return(
        <div className="tasklist">
           {data.tasks.map((elem,ind)=>{
            if(elem.newTask)
            {
                return <NewTask key={ind} task={elem}/> 
            }
            if(elem.active)
            {
                return <AcceptTask key={ind} task={elem}/>       
            }
            if(elem.completed)
            {
                return <CompleteTask key={ind} task={elem}/>      
            }
            if(elem.failed)
            {
                return <FaildTask key={ind} task={elem}/>   
            }
           })}         
        </div>
    )
}
export default Tasklist;