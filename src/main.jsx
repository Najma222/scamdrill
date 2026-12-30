import {createRoot} from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/anek-latin'
import '@fontsource-variable/anek-devanagari'
import '@fontsource-variable/anek-kannada'
import './styles.css'
import {watchViewport} from './lib/viewport.js'
watchViewport()
createRoot(document.getElementById('root')).render(<App/>)
