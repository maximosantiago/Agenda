function Nav({onAgregar}){
    return (
        <nav>
           <div className="proyecto">
                <div className="logo"><i className="fa fa-user"></i></div>
                <div className="titulo">Gestor de Contactos</div>
           </div>
           <button className="add-contact" onClick={onAgregar}><i className="fa fa-plus"/> Agregar contacto</button>
        </nav>

    )
}

export default Nav;