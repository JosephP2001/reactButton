import React from 'react'

export default function Gallery({enable, name, sendMethod}){  //Destructive could be here too
    //const {name,sendMethod}= obj;
    console.log(enable, name, sendMethod);
   
sendMethod("Hi from Gallery");

if(enable){
    return <span>{name}</span>
}

        
    return (
        <section>
        
        {enable?                    //if, CONDICIÓN 
            <h1>Científicos</h1>
            :<h1>Estudiantes</h1>
       }
        <img 
        src="https://th.bing.com/th/id/OIP.Y0e22Z6uKNjm5aKiTtPz9QHaE8?w=291&h=194&c=7&r=0&o=7&pid=1.7&rm=3" 
        alt="Alan"
        />
        </section>
    )
                                                        }