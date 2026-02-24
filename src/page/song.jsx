import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Card from '../component/card';

const Song = () => {
  const [search,setSearch] = useState("")
  const [song,setSong] = useState([])
  const [loading,setLoading] = useState(false)

  const fetchMusic = async () => {
    if(!search) return;
    try {
    setLoading(true)  
       const res = await axios.get(`https://itunes.apple.com/search?term=${search}&media=music&limit=100`)
       console.log(res.data.results);
       setSong(res.data.results)
       setLoading(false)
    } catch (error) {
     console.log(error);
      
    }
  }

  useEffect(()=>{
    fetchMusic()
  },[])

  return (
  <>
  <div className='sec1 justify-items-center'>
  <h1 className=' h1 lg:text-6xl md:text-6xl sm:text-5xl max-sm:text-3xl text-emerald-400 text-center mt-9'>Improve Your Music <br /> Taste</h1>
  <div className='sec2' >
  <input className='bg-white lg:min-w-120 font-bold text-2xl md:min-w-76 sm:min-w-80 lg:h-11 md:h-12 sm:h-11 mt-10 max-sm:w-66 max-sm:h-9 rounded-full justify-items-center' type="text" placeholder='Search for music' value={search} onChange={(e)=>setSearch(e.target.value)} /> 
  <button className='bg-emerald-300 ml-3 w-23 h-12 rounded' onClick={fetchMusic} >Search</button>
  
  
  </div>
  
  {loading && 
<div className='loader mt-8'>
  <div className='l'></div>
  <div className='l'></div>
  <div className='l'></div>
  <div className='l'></div>
  <div className='l'></div>
  <div className='l'></div>
  <div className='l'></div>
  <div className='l'></div>
  <div className='l'></div>
</div> }
  </div>
  <Card song={song}/>
  </>  
  )
}

export default Song