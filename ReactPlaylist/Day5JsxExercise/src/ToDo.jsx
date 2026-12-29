import vaishnavi from "./assets/vaishnavi.jpg" ;

function ToDo(){
    function callFun(){
        alert("funtion called");
    }
    return(
        <div>
            <h3>Vaishnavi Ramdas Kasar</h3>
            <img src={vaishnavi} alt="photo" className="img"/>
            <ul>
                <li>Invent new traffic lights</li>
                <li>Rehearse a moive scene</li>
                <li>Improve the spectrum technology</li>
            </ul>
            
            <button onClick={callFun}>Click Me</button>
        </div>
    )
}

export default ToDo