import {useState, useEffect, use} from 'react'

function Contacto(props){

    const [contacto, setContacto] = useState({
        id: props.id,
        nombre: props.nombre,
        telefono: props.telefono,
        email: props.email,
        favorito: props.favorito,
        contenido: props.contenido,
        creado: props.creado
    })

    //Estado para animacion de eliminar
    const [removing, setRemoving] = useState(false)

    useEffect(()=>{
        setContacto({
            id: props.id,
            nombre: props.nombre,
            telefono: props.telefono,
            email: props.email,
            favorito: props.favorito,
            contenido: props.contenido,
            creado: props.creado
        })
    }, [props])


    const handleEdit = () =>{

        props.onModo(contacto, "editar")

    }

    const handleFavorito = ()=>{
        props.onModo(contacto, "favorito")
    }

    const handleDelete =()=>{

        if(window.confirm(`¿Estás seguro que deseas eliminar a ${contacto.nombre}?`)){
            setRemoving(true)
            setTimeout(()=>{
                
                props.onModo(contacto, "eliminar")
            }, 500)

        }
        
    }

    return (    
        <div className={`contacto ${removing ? "removing" : ""}`}>
            <div className="options">
                <div className="lapiz" onClick={handleEdit}><i className="fas fa-pencil-alt"></i></div>
                <div className="borrar" onClick={handleDelete}><i className="fas fa-trash-alt"></i></div>
                <div className="estrella" onClick={handleFavorito}><i className={`${props.favorito==true ? "fas" : "far"} fa-star`}></i></div>
            </div>
            <h2> {contacto.nombre} </h2>
            <p> Numero: {contacto.telefono}</p>
            <p> Email : {contacto.email ? contacto.email : "..."}</p>
            <p> Notas : {contacto.contenido ? contacto.contenido: "..."}</p>
        </div>
    )
}

export default Contacto;