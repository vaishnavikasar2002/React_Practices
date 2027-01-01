import { useState } from "react";
import College from "./College";
import Student from "./Student";
import User from "./User";


function App() {

  // using variable
  let userName = "Rahul Pawar";
  let age = 25;
  let email = "rahul@124gmail.com";

  //  using object
  let userObj = {
    name: "Chetan pawar",
    age: "29",
    email: "chetan32479@gamil.com"
  }

  let collegeNames = ["IIT", "MIT", "NIT"]

  const [student, setStudent] = useState()


  return (
    <>
      <h1>Pass JSX with Props</h1>

      {student && <Student name={student} />}
      <button onClick={() => setStudent("Aarvi")}>Update student name</button>

      <User name="Vaishnavi Kasar" age={24} email="vaishnavi@gmail.com" />    {/* 1 way to right vode */}
      <User name={userName} age={age} email={email} />    {/* 2nd way to right vode */}
      <User user={userObj} />
      <College name={collegeNames[0]} />
      <College name={collegeNames[1]} />
      <College name={collegeNames[2]} />

    </>
  )
}

export default App
