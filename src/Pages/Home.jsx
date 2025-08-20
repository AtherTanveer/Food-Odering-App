import React,{useState} from 'react'
import Header from '../Components/Header'
import About from '../Components/About'
import Menu from '../Components/Menu'
import Food from '../Components/Food'
import Chef from '../Components/Chef'
import Gallary from '../Components/Gallary'
const Home = () => {
  const [category,setCategory]=useState("All")
  return (
    <div>
      <Header/>
      <About/>
      <Menu category={category} setCategory={setCategory}/>
      <Food category={category} setCategory={setCategory}/>
      <Chef/>
      <Gallary/>
    </div>
  )
}

export default Home
