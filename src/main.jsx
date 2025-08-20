import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { BrowserRouter } from 'react-router-dom'
import StoreContextProvider, { StoreContext } from './Context/StoreContext.jsx'
import Food_filterProvider,{Food_filter} from './Context/Foodfilter.jsx'
import ItemcountProvider, { Itemcount } from './Context/itemcount.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StoreContextProvider>
    <Food_filterProvider>
      <ItemcountProvider>
      <App/>
      </ItemcountProvider>
    </Food_filterProvider>
  </StoreContextProvider>
  </BrowserRouter>,
)
