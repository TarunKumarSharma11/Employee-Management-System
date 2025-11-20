import { useContext, useRef } from "react";

import { Contxt } from "../../Context/Context";
import { getLocalStorage } from "../../Utils/LocalStorage";
const Createtask=()=>{
    const Title=useRef('')
    const Date=useRef('')
    const Asign=useRef('')
    const Category=useRef('')
    const Description=useRef('')
    const {setuserData}=useContext(Contxt)
    const onSubmitHandlar=(e)=>{
        e.preventDefault()
        const title=Title.current.value
        const date=Date.current.value
        const asign=Asign.current.value
        const category=Category.current.value
        const description=Description.current.value
        Title.current.value="";
        Date.current.value="";
        Asign.current.value="";
        Category.current.value="";
        Description.current.value=""
        const employees=JSON.parse(localStorage.getItem('Employees'))
        const employee=employees.find(emp=>emp.firstname===asign)
        if(employee)
        {
            employee.taskCount.newTask++
            employee.tasks.push({title,date,category,description,newTask:true,active:false,completed:false,failed:false})
            localStorage.setItem('Employees',JSON.stringify(employees))
            setuserData(getLocalStorage())
            console.log(employee)
        }
        else{
            alert("user not found")
        }
    }
    return(
        <form onSubmit={onSubmitHandlar} className="createtask">
                <div className="div1">
                    <div>
                        <p>Task Title</p>
                        <input ref={Title} type="text" placeholder="Make a Ui design" />
                    </div>
                    <div>
                        <p>Date</p>
                        <input type="date" ref={Date}/>
                    </div>
                    <div>
                        <p>Asign to</p>
                        <input type="text" ref={Asign} placeholder="employee name" />
                    </div>
                    <div>
                        <p>Category</p>
                        <input type="text" ref={Category} placeholder="design, dev, etc" />
                    </div>
                </div>
                <div className="div2">
                    <div>
                        <p>Description</p>
                        <textarea ref={Description} rows={10}></textarea>
                    </div>
                    <button>Create Task</button>
                </div>
            </form>
    )
}
export default Createtask;