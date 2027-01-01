function User({ name, age, email }) { //3rd way - he cut karun fkt user pass karaycha teva op shoe hoila

    //console.log(name,age); //console- vaishnavi kasar
    return (
        <div>
            <hr />
            <h1>User Component</h1>
            {/* 3rd way obj - {user.name} */}
            <h2>Name: {name}</h2>
            <h2>Age: {age}</h2>
            <h2>Email : {email}</h2>
        </div>
    )
}

export default User;