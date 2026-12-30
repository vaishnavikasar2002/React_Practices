import Color,{Red,Green} from "./Color"

//    1. Create your first React component.

function App(){
  return(
    <div>
        <h1>First Component</h1>
        <Welcome/>
        <Name/>
        <StudentName/>
        <Red/>
        <Green/>
        <Fragment/>
        <Condition/>
        <Header/>
        <Footer/>

    </div>
  )
}

// 2. Create a Welcome component.

function Welcome(){
    return(
        <div>
            <h1>Welcome Component</h1>
        </div>
    )
}

// 3. Display your name using JSX.

function Name(){

    let name = "vaishnavi kasar"
    return(
        <div>
            <h1>My name is {name}</h1>
        </div>
    )
}

// 4. Display JavaScript variables inside JSX.

function StudentName(){

    let name1 = "Rahul Pawar"
    let name2 = "Chetan Pawar"
    return(
        <div>
            <h1>{name1}</h1>
            <h1>{name2}</h1>
        </div>
    )
}

// 6. Use React Fragment to group elements.

function Fragment(){
    return(
        <>
            <h1>Hello React</h1>
            <h1>This is react Fragment</h1>
        </>
    );
}

//  7. Render a component conditionally.

function Condition(){

    let isLoggedIn = true;
    return(
        <div>
            {isLoggedIn ? <h1>Welcome Component</h1> : <h1>Login Component</h1>}
        </div>
    )
}

// 8. Create reusable Header and Footer components.

function Header(){
    return(
        <div>
            <h1>My Website</h1>
            <h1>Home</h1>
            <h1>About</h1>
        </div>
    )
}

function Footer(){
    return(
        <div>
            <h1>Copyright©3628</h1>
            <h1>All Rights Reserved</h1>
        </div>
    )
}








export default App;