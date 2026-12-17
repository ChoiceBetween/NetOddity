import {createRoot} from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import {ArticlesProvider} from './lib/ArticlesContext'
import App from './App'
import './styles.css'
createRoot(document.getElementById('root')).render(<HashRouter><ArticlesProvider><App/></ArticlesProvider></HashRouter>)
