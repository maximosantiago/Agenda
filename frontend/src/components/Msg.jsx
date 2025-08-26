import {useState, useEffect} from 'react'

function Msg({type , msg, del_msg}){
    const[mostrar, setmostrar]=useState(false)

    useEffect(()=> {
        setmostrar(true)
        const timeout= setTimeout(()=>{
            setmostrar(false)

            setTimeout(()=>{
                del_msg()
            }, 700)

        },3000)
    },[])

    console.log(type, msg)

    return (
        <>
            <div className={`msg ${mostrar ? 'show' : ''} ${type} `}>
                <p>{msg}</p>
            </div>
        </>

    )
}

export default Msg;