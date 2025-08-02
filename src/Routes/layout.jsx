import { Outlet } from "react-router";
import Header from "../Components/header";
import Footer from "../Components/footer";

function Layout(){
    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        </>
    )
}
export default Layout;