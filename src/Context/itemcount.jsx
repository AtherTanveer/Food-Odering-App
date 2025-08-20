import { createContext, useState } from "react";

export const Itemcount = createContext(null);

const ItemcountProvider = (props)=>{

    const [itemcount,setitemcount] = useState(0);
    
    const increment=(index)=>{
        setitemcount(prev=>({
            ...prev,[index]:(prev[index]||0)+1
        }));

        // alert(index);
     }

     const decrement=(index)=>{
        setitemcount(prev=>({
            ...prev,[index]:(prev[index]||0)-1
        }));
     }
    return(
        <Itemcount.Provider value={{itemcount,increment,decrement}}>
            {props.children}
        </Itemcount.Provider>
    )
      
}   

export default ItemcountProvider;