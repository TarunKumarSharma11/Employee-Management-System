import { createContext, useEffect, useState } from "react";
import { getLocalStorage } from "../Utils/LocalStorage";

export const Contxt=createContext()

const Context=({children})=>{
    const [userData,setuserData]=useState(NaN)
    useEffect(()=>{
       setuserData(getLocalStorage())
    },[])
    return(
        <Contxt.Provider value={{userData,setuserData}}>
            {children}
        </Contxt.Provider>
    )
}
export default Context