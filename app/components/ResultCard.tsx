import React from 'react'

interface MediaItem {
    id: string
    type: string
    title: string
    thumbnail: string
    src: string
}

const ResultCard = ({item}:{item:MediaItem}) => {
  return (
    <div className='bg-amber-600 h-80 w-80 rounded-md'>
        {item.type==="photo"?<img src={item.src} className='h-full w-full'/>:""}
        {item.type==="video"?<video autoPlay muted controls src={item.src} className='h-full w-full'/>:""}
        {item.type==="GIF"?<img src={item.src} className='h-full w-full'/>:""}
        <h1 className='px-4'>{item.title}</h1>
    </div>
  )
}

export default ResultCard