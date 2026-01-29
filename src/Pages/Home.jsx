import Banner from "../Component/Banner";
import Contactus from "../Component/Contactus";
import Footer from "../Component/footer";
import Navbar from "../Component/Navbar";
import Ourfeatures from "../Component/ourfeatures";
import Menu from "./Menu";

function Home () {
    return (
        <div>
            <Navbar />
            <Banner />
            <Ourfeatures />
            <Menu />
            <Contactus />
            <Footer />
        </div>
    )
}
export default Home;