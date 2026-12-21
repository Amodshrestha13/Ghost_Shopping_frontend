import HomeData from "./HomeData";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Home2 from "./Home2";
import Home from './Home'
import About from "./About";
import NewArrival from "./NewArrival";

function LandingPage(){
    return(
        <>
        <Header/>
        <Home/>
        <About/>
        <NewArrival/>
        <Home2/>
        <Footer />
        
        </>
    )
}
export default LandingPage