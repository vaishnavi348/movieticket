import React from 'react'
import HeroSection from '../components/HeroSection'
import FeaturedSection from '../components/FeaturedSection'
import MovieCard from '../components/MovieCard'
import TrailerSection from '../components/TrailerSection'
import Favorite from './Favorite'
import MovieDetails from './MovieDetails'


const Home = () => {
  return (
    <>
    <HeroSection/>
    <FeaturedSection/>
    <MovieCard/>
    <TrailerSection/>
    </>
  )
}

export default Home