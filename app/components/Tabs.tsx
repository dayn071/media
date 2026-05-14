import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SearchType, setActiveTab } from '../redux/feature/searchSlice'

const Tabs = () => {
    const dispatch = useDispatch()
    const activeTab = useSelector((state:SearchType ) => state.search.activeTab)

    const tabs = ['photos', 'videos', 'GIFs']
  return (
    <div>{tabs.map((elem, i)=>{
        return (
            <button onClick={() => {
                dispatch(setActiveTab(elem))
            }} key={i} className={`${activeTab===elem?"bg-emerald-600":"bg-gray-950"} transition text-white ms-5 w-30 h-10 rounded-md text-xl mt-4 active:scale-95`}>{elem}</button>
        )
    })}</div>
  )
}

export default Tabs