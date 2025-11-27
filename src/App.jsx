import './App.css'
import NavBar from './components/NavBar'
import ContadorComponent from './components/ContadorComponent'
import ItemListContainer from './components/ItemListContainer'



function App() {
  // const listaProductos = ['Robot Hogar','Tableta',
  //                         'Drone',
  //                         'Camara 360']

  return (
    <>
<NavBar/>
<p className='main-title'>Bienvenido a MISION TECNO</p>
<ItemListContainer productos={"Productos a eleccion"}/>

{/* <ItemListContainer productos={listaProductos[1]}/>
<ItemListContainer productos={listaProductos[2]}/>
<ItemListContainer productos={listaProductos[3]}/> */}

      
      
    </>
  )
}

export default App
