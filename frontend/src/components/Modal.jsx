function Modal({children, onClose}){
    return (
        <div className="modal-backdrop" onClick={onClose}>
            
            <div className="modal" onClick={(e)=>e.stopPropagation()}>
                <div className="close" onClick={onClose}><i className="fas fa-times"></i></div>
                {children}
            </div>
        </div>
    )
}

export default Modal;