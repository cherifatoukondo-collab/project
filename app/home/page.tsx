
import "./Home.css"
import Etudiant  from "../../component/Etudiant"
import Appli from "../../component/Appli"
import Form from "../../component/Form"
const home = () => {
  return (
     <>

    
   <div className="hero">
      <img
        src="https://tse3.mm.bing.net/th/id/OIP.ioVLtE2eYYG2o5yoC1PFPAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
        alt="Hero"
        className="hero-image"
      />
      
    </div> 
    <h1> Fiche d'inscription </h1>
    <Etudiant
      nom="KONDO"
      prenom="Cherifatou Espérance"
      age="21"
      Niveau="licence 3"
      Ecole="2iE"
      email="cherifatoukondo@gmail.com"
    />
    <div><h1>Matières</h1></div>
    <Appli/>
    <div><h1> Newsletter</h1></div>
    <Form/>
    </>
  );


};

export default home;