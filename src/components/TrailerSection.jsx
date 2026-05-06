import React, { useState } from 'react'
import BlurCircle from './BlurCircle'
import { dummyTrailers } from '../assets/assets'
import ReactPlayer from "react-player"
import { PlayCircleIcon } from 'lucide-react'

const TrailerSection = () => {

  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0])

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>

      <p className='text-gray-300 font-medium text-lg '>
        Trailers
      </p>

      {/* VIDEO PLAYER */}
      <div className='relative mt-6 flex justify-center'>
        <BlurCircle top='-100px' right='-100px' />

        {currentTrailer && (
          <ReactPlayer
            url={currentTrailer.videoUrl}
            controls
            playing={false}
            width="100%"
            height="500px"
          />
        )}
      </div>

      {/* TRAILER IMAGES */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-8 max-w-4xl mx-auto'>
        {dummyTrailers.map((trailer, index) => (
          <div
            key={index}
            className='relative cursor-pointer hover:scale-105 transition'
            onClick={() => setCurrentTrailer(trailer)}
          >

            <img
              src={trailer.image}
              alt="trailer"
              className='rounded-lg w-full h-40 object-cover'
            />

            <PlayCircleIcon
              className='absolute top-1/2 left-1/2 w-10 h-10 text-white transform -translate-x-1/2 -translate-y-1/2'
            />

          </div>
        ))}
      </div>

    </div>
  )
}

export default TrailerSection