import React from 'react'

const Signin = () => {
    
    //Define the two hooks for capturing/ storing the users input
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    //Declare the three additional hooks 
    const [loading, setLoading] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    //below is  a function that will handle the sign in action
    const handleSubmit = async (event) => {
        //below we prevent our site from reloading
        event.preventDefault();

        //update the loading hook with a message
        setLoading ("ngoja kiasi....")

    return (
        <div className='row justify-content-center mt-4'>
            <div className="col-md-6 card shadow p-4">
                <h1 className ='text-primary'>Sign In</h1>

                <form>
                    <input type="email"
                    placeholder='Enter the email adress here....' 
                    className='form-control'
                    required/> <br />

                    <input type="password"
                    placeholder='Enter the password here....'
                    className='form-control'
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    /> <br />

                    <input type="submit" value="Sign In" className='btn btn-primary' /> <br /> <br />
                </form>

            </div>
            
        </div>
    )
}
}

export default Signin;