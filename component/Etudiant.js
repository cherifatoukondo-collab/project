
  const Etudiant = (props) => {
  return (
   
    <section>
    
      <h2>Nom: {props.nom}</h2>
      <h2>Prenom: {props.prenom}</h2>
      <h3>age: {props.age} </h3>
      <h4>Ecole: {props.Ecole} </h4>
      <h4>Niveau: {props.Niveau} </h4>
      <h4>email: {props.email} </h4>
    
    </section>
  );
};   
export default Etudiant;
  

