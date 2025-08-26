import { useState, useEffect } from 'react'
import './App.css'
import Contacto from './components/Contacto.jsx'
import Formulario from './components/Formulario.jsx'
import Modal from './components/Modal.jsx'
import Nav from './components/Nav.jsx'
import Buscador from './components/Buscador.jsx'
import Msg from './components/Msg.jsx'

function App(){

  //loading

  const [loading, setLoading] = useState(true)

  //mensajes
  const [Mensajes, setMensajes] = useState(null)

  //modal
  const [onModal, setonModal] = useState(false)

  //Guardar todos los contactos
  const [Contactos, setContactos] = useState([])

  //Contacto editable
  const [editableContacto, setEditableContacto] = useState(null)

  //Estado para tener todos los contactos

  const [allContactos, setAllContactos] = useState([])

  console.log("Contactos", Contactos)
  //API
  const API_URL = "http://localhost:8000/api/agenda/"

  
  useEffect(()=> {
    fetch(API_URL, {
      "method":"GET",
      "headers": {"Content-Type": "application/json"}
    })
    .then(response=> response.json())
    .then(data => {
      setContactos(data)
      setAllContactos(data)
    })
    .catch(error => console.error("Error fetching contacts:", error))
    .finally(()=> {
      setTimeout(() => {
        setLoading(false)
      }, 3000)
    })  
  }, [])

  return (
  <>
    {/* Navbar */}
    <Nav onAgregar={() => setonModal(true)} />

    {/* Mensajes flotantes */}
    {Mensajes && (
      <Msg
        type={Mensajes.type}
        msg={Mensajes.msg}
        del_msg={() => setMensajes(null)}
      />
    )}

    {/* Buscador */}
    <Buscador
      onSearch={(params) => {
        const { nombre, filtro } = params;

        const contactsfiltrados = allContactos
        // primero filtramos favoritos / todos
        .filter(c => filtro === "todos" ? true : (filtro === "favoritos" ? c.favorito : true))
        // después filtramos por nombre
        .filter(c => c.nombre.toLowerCase().includes(nombre.toLowerCase()))
        // y si es "recientes", ordenamos
        .sort((a, b) => {
          if (filtro === "recientes") {
            return new Date(b.createdAt) - new Date(a.createdAt); // más nuevos primero
          }
          return 0; // si no es "recientes", no cambia el orden
        });
        setContactos(contactsfiltrados);
      }}
    />

    {/* Título */}
    <h2 style={{ textAlign: "center" }}>Mis contactos</h2>

    {/* Loading inicial */}
    {loading ? (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando contactos...</p>
      </div>
    ) : (
      <>
        {/* Lista de contactos */}
        <div className="contactos">
          {Contactos.length != 0 ? Contactos.map((c) => (
            <Contacto
              key={c.id}
              id={c.id}
              nombre={c.nombre}
              telefono={c.telefono}
              email={c.email}
              favorito={c.favorito}
              contenido={c.contenido}
              creado={c.created}
              onModo={(contact, accion) => {
                if (accion === "editar") {
                  setEditableContacto(contact);
                  setonModal(true);
                } 
                else if (accion === "eliminar") {
                  if (window.confirm("¿Seguro querés eliminar este contacto?")) {
                    fetch(API_URL + contact.id + "/", {
                      method: "DELETE",
                      headers: { "Content-Type": "application/json" },
                    })
                      .then((response) => {
                        if (response.status === 204) {
                          setContactos(
                            Contactos.filter((x) => x.id !== contact.id)
                          );
                          setAllContactos(
                            allContactos.filter((x) => x.id !== contact.id)
                          );
                          setMensajes({
                            type: "error",
                            msg: "Contacto eliminado correctamente",
                          });
                        } else if (response.status === 404) {
                          setMensajes({
                            type: "error",
                            msg: "Error: Contacto no encontrado",
                          });
                        }
                      })
                      .catch((error) => {
                        setMensajes({
                          type: "error",
                          msg: "Error: No se pudo eliminar el contacto",
                        });
                      });
                  }
                }
                else if(accion === "favorito"){
                  fetch(API_URL + contact.id + "/", {
                    'method':'PATCH',
                    'headers': {'Content-Type':'application/json'},
                    'body': JSON.stringify({ 'favorito': !contact.favorito })
                  })
                  .then(response => response.json())
                  .then(data => {
                    console.log("recibiendo favorito")
                    const mapeo = Contactos.map(c => c.id === data.id ? data : c)
                    setContactos(mapeo)
                    setAllContactos(mapeo)
                  })
                }
              }}
            />
          )) : (
            <div className="noFound">
              <p>No hay contactos disponibles</p>
            </div>
          )}
        </div>

      </>
    )}

    {/* Modal con formulario */}
    {onModal && (
      <Modal
        onClose={() => {
          setonModal(false);
          setEditableContacto(null);
        }}
      >
        <Formulario
          initialState={editableContacto}
          onSubmit={(c) => {
            if (editableContacto) {
              // Editar contacto
              fetch(API_URL + c.id + "/", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(c),
              })
                .then((res) => res.json())
                .then((data) => {
                  const updatedContacts = Contactos.map((x) =>
                    x.id === data.id ? data : x
                  );
                  setContactos(updatedContacts);
                  setAllContactos(updatedContacts);
                  setonModal(false);
                  setMensajes({
                    type: "success",
                    msg: "Contacto editado correctamente",
                  });
                });
            } else {
              // Agregar contacto
              fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(c),
              })
                .then((res) => {
                  if (!res.ok) {
                    throw new Error("Error al agregar contacto");
                  }
                  return res.json();
                })
                .then((data) => {
                  setContactos([...Contactos, data]);
                  setAllContactos([...allContactos, data]);
                  setMensajes({
                    type: "success",
                    msg: "Contacto agregado correctamente",
                  });
                  setonModal(false);
                })
                .catch((error) =>
                  setMensajes({ type: "error", msg: error.message })
                );
            }
          }}
        />
      </Modal>
    )}
  </>
);

}


export default App;
