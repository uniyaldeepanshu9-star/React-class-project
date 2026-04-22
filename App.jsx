import React from "react"
import {BrowseRouter, Routes} from 'react-router-dom'
import Home from './component/Home'
import Bollywood from './component/Bollywood'
import Hollywood from './component/Hollywood'


const App = () => {
    return (
        <div>
            <BrowseRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/bollywood" element={<bollywood/>}/>
                <Route path="/hollywood" element={<hollywood/>}/>
                <Route path="/Technology" element={<Technology/>}/>
                </Routes>
                </BrowseRouter>
        </div>
    )
}

export default App 