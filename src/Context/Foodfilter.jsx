import { Children, createContext, useState } from "react";
import { food_list } from "../assets/assets";

export const Food_filter = createContext(null);

const Food_filterProvider = (props)=> {

    const [Foodhook, setFoodhook] = useState(food_list);
    
    const givefoodhook = ()=>{
        return {Foodhook , setFoodhook}
        }

return(
    <Food_filter.Provider value={{givefoodhook}}>
         {props.children}
    </Food_filter.Provider>
    )

}


export default Food_filterProvider;