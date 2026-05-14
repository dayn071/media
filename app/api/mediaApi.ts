import axios from "axios";

const UNSPLASH_KEY = process.env.NEXT_PUBLIC_UNSPLASH_KEY
const PEXELS_KEY = process.env.NEXT_PUBLIC_PEXELS_KEY
const giphyKey = process.env.NEXT_PUBLIC_GIPHY_KEY


export async function fetchPhotos (query:string, page=1, per_page=5){
    const res = await axios.get('https://api.unsplash.com/search/photos',{
        params:{
            query,
            page,
            per_page
        },
        headers:{
            Authorization:`Client-ID ${UNSPLASH_KEY}`
        }
        
    }
    )
    return res.data
}


export async function fetchVideos (query:string, per_page=5){
    const res = await axios.get('https://api.pexels.com/v1/videos/search',{
        params:{
            query,
            per_page
        },
        headers:{
            Authorization:PEXELS_KEY
        }
        
    }
    )
    
    return res.data
}


export async function fetchGifs (query:string, per_page=5){
    const res = await axios.get('https://api.giphy.com/v1/gifs/search',{
        params:{
           api_key: giphyKey,
            q: query,
            limit: per_page,
            rating: 'pg'
        },
        
    }
    )
    
    return res.data.data
}