const Appli = () => {

 const Cours = ["IA","MARKETING","Economie numerique","Generalité IA"];

  return (
    <main>
      {Cours.map((cour) => (
        <ul key={Math.random()}>
          <li>{cour}</li>
        </ul>
      ))}
    </main>
  );
 };
  export default Appli;