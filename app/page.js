import Ellipse2 from "./assets/Ellipse 2.png";
import Language from "./assets/Language.png";
import Blockchain from "./assets/blockchain.png";

import Navbar from "./components/Navbar";
import Hero1 from "./components/Hero1";
import Button from "./components/Button";
import Icon from "./components/Icon";
import OurCoreOffering from "./components/OurCoreOffering";
import OurProjectPortfolio from "./components/OurProjectPortfolio";
import GlobalCompliances from "./components/GlobalCompliances";
import KeyBenefits from "./components/KeyBenefits";
import OurClients from "./components/OurClients";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import OurExpertise from "./components/OurExpertise";


export default function Home() {
  return (
    <div className="bg-[#000000] w-full font-sans text-[#ffffff] z-1 relative  text-[12px]">

      <img src={Ellipse2.src} className=" z-10 absolute " />
      <Navbar />
      <Hero1 />
      <Button />
      <Icon />
      <KeyBenefits/>
      <OurCoreOffering />
      <OurExpertise/>
      <OurProjectPortfolio />
      <GlobalCompliances/>
      <OurClients/>
      <ContactForm/>
       <Footer/> 
 
    </div>


  );
}
 