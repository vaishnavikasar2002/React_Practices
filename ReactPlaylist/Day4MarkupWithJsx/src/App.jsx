

function App() {
  const name = "vaishnavi kasar";
  let x = 20;
  let y = 20;
 
  return (
    <>
      <div>
        <h1>Writing markup with jsx : {name}</h1>
        <h3>{10+40}</h3>
        <h3>{x*y}</h3>
        <button onClick={()=>alert("hello")}>Click</button>
      </div>  
    </>
  )
}

export default App
