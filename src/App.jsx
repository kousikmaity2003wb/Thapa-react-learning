// import Card from "./components/Card"
// import Intervewquestion from "./components/Intervewquestion"
// import  {Header}  from "./components/Header"
import NetflixSeries from "./components/NetflixSeries"
import seriseData from "./Api/seriseData.json"
import Footer from "./components/Footer"

const App = () => {
  return (
    <>
      {/* <Card/> */}
      {/* <Header/> */}
      {/* <Intervewquestion/> */}
      {seriseData.map((curElem) => (
        <NetflixSeries key={curElem.id} data={curElem} />))}
        <Footer/>

    </>

  )
}

export default App