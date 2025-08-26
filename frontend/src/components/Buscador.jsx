import {useState} from "react";

function Buscador({onSearch}){

    const [parametros, setParametros] = useState({
        nombre: "",
        filtro: "todos"
    })

    const handleChange=(e)=>{

        const {name, value} = e.target

        setParametros({
            ...parametros,
            [name]: value
        })


        onSearch({
            ...parametros,
            [name]: value
        })

    }


    return (
        <div className="buscador">
            <div className="nombre">
                <i className="fas fa-search"></i>
                <input type="text" name="nombre" value={parametros.nombre} onChange={handleChange} placeholder="Buscar contacto..." />
            </div>

            <select className="filtro" name="filtro" id="filtro" value={parametros.filtro} onChange={handleChange}>
                <option value="todos"> Todos</option>
                <option value="favoritos"> Favoritos</option>
                <option value="recientes"> Recientes</option>
            </select>
        </div>
    )
}

export default Buscador;