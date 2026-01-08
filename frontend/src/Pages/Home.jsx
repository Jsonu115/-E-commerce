import React from 'react'
import HomeLayout from '../components/HomeLayout'
import Homeproduct from '../Components/Homeproduct'
import NewArrival from '../Components/NewArrival'
import Subscribe from '../Components/subscribe'
import Clint from '../Components/Clint';
import WhySection from '../Components/WhySection'
function Home() {
  return (
    <HomeLayout>
    {/* why section */}
      <WhySection/>
      {/* new arrival */}
    <NewArrival/>
      {/*Homeproduct*/}
      <Homeproduct/>
      {/*subscribe*/}
      <Subscribe/>
      {/*Clint*/}
      <Clint/>  
    </HomeLayout>
  )
}

export default Home