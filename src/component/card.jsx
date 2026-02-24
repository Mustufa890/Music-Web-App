import React from 'react'

const Card = ({song}) => {
  return (
  <>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-32 rounded-full'>
  {song.map((song)=>(
  <div key={song.trackId}>
  <img className='w-3xl' src={song.artworkUrl100} alt="" /> 
  <audio className='mt-4 w-full md:w-2/5 lg:w-2/3' src={song.previewUrl} controls></audio> 
  </div>  
  ))} 
  </div>
  </>  
  )
}

export default Card