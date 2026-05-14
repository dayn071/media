import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchGifs, fetchPhotos, fetchVideos } from '../api/mediaApi'
import { setError, setLoading, setResults } from '../redux/feature/searchSlice'
import type { RootState } from '../redux/store'
import ResultCard from './ResultCard'


const ResultGrid = () => {
  const dispatch = useDispatch()

    const {query, error, loading, results, activeTab} = useSelector((store:RootState)=>store.search)

    interface MediaItem {
    id: string
    type: string
    title: string
    thumbnail: string
    src: string
}

    useEffect(function(){
      if(!query) return
        const getData = async() => {
        try {
          dispatch(setLoading())
          let res = []
          if(activeTab==="photos"){
              let data = await fetchPhotos("gay porn")
                res = data.results.map((item:any) => ({
                id:item.id,
                type:"photo",
                title:item.alt_description,
                thumbnail:item.urls.small,
                src:item.urls.full
               }))
              console.log(res)
          }
          if(activeTab==="videos"){
              let data = await fetchVideos("gay porn")
                res = data.videos.map((item:any) => ({
                id:item.id,
                type:"video",
                title:item.user.name || "video",
                thumbnail:item.image,
                src:item.video_files[0].link
               }))
              console.log(res)
          }
          if(activeTab==="GIFs"){
              let data = await fetchGifs("gay porn")
                res = data.map((item:any) => ({
                id:item.id,
                type:"GIF",
                title:item.title || "GIF",
                thumbnail:item?.bitly_gif_url,
                src:item.images?.original?.url
               }))
              console.log(res)
          }
          dispatch(setResults(res))
        } catch (error:any) {
          dispatch(setError(error.message))
          console.error(error)
        }
    }
    getData()
    },[query, activeTab])
    if(error){
      return <h1>Error</h1>
    }
    if(loading){
      return <h1>Loading</h1>
    }
    
  return (
    <div className='flex justify-center flex-wrap gap-5  py-10 overflow-auto'>
   {results.map((item:MediaItem, i) => {
      return <div className='' key={i}>
          <ResultCard item={item}/>
        </div>
    })}</div>
)
}
export default ResultGrid