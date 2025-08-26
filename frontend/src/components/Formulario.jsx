import {useState} from 'react'

function Formulario({initialState, onSubmit}){
    const [formData, setformData]=useState(initialState || {
        id: "",
        nombre:"",
        telefono:"",
        email:"",
        contenido:""
    })

    console.log("form data ", initialState)

    const [errors, setErrors]= useState({})

    const validate= ()=>{

        let newErrors={}

        if(formData.nombre.trim() === "" || formData.telefono.trim() === ""){
            newErrors.nombre="Nombre es requerido"
        }
        if(formData.telefono.trim().length < 8 || formData.telefono.trim().length > 15){
            newErrors.telefono="Telefono debe tener entre 8 y 15 caracteres"
        }
        else if(/[^0-9]/.test(formData.telefono)){
            newErrors.telefono="Telefono solo debe contener numeros"
        }
        if(formData.email.trim() !== "" && !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)){
            console.log("email")
            newErrors.email="Email no es valido. Por favor, ingrese nuevamente"
        }
        setErrors(newErrors)

        return newErrors
    }

    const handleChange=(e)=>{
        setformData({
            ...formData,
            [e.target.name]: e.target.value // Se pone en corchetes para que javascript ponga el valor de name como nombre de la clave
        })
    }

    const handleSubmit =(e)=>{
        e.preventDefault()

        const handleErrors=validate()

        if (Object.keys(handleErrors).length > 0) {
            console.log("Errores de validacion:", errors);
            return
        }
        onSubmit(formData);
        if (initialState == ""){
            setformData({
            nombre:"",
            telefono:"",
            email:"",
            contenido:""
            })
        }
        
    }

    return (
        
        <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input type="text" id="nombre" name="nombre" placeholder='Ingrese su nombre' onChange={handleChange} value={formData.nombre}/>
                <p className={`formerror ${errors.nombre && "show"}`}><i className='fa-solid fa-circle-exclamation error-icon'></i>     {errors.nombre}</p>
            </div>
            <div className="form-group">
                <label htmlFor="telefono">Telefono</label>
                <input type="text" id="telefono" name="telefono" placeholder='+54 2954 693545' onChange={handleChange} value={formData.telefono}/>
                <p className={`formerror ${errors.telefono && "show"}`}><i className='fa-solid fa-circle-exclamation error-icon'></i>    {errors.telefono}</p>
            </div>
            
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="text" id="email" name="email" onChange={handleChange} value={formData.email} />
                <p className={`formerror ${errors.email && "show"}`}><i className='fa-solid fa-circle-exclamation error-icon'></i>    {errors.email}</p>
            </div>
            <div className="form-group">
                <label htmlFor="contenido">Contenido</label>
                <textarea id="contenido" name="contenido" onChange={handleChange} value={formData.contenido}></textarea>
            </div>
            <input type="submit" value={initialState ? "Editar" : "Agregar"} />
        </form>
    )
}

export default Formulario;