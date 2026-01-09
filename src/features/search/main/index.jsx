import { useState } from 'react'
import { SideBar } from '../sidebar'
import { MainContainer } from '../main-container'

export default function Main() {
    const [data, setData] = useState([]);

    return (
        <div className='main-container'>
            <SideBar setData={setData}/>
            <MainContainer />
        </div>
    )
}
