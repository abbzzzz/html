import react from 'react'
import { Link } from 'react-router-dom';

const Signup = () => {
    //initialise the hooks
    const [username, setUsername] = react.useState('');
    const [email, setEmail] = react.useState('');
    const [password, setPassword] = react.useState('');
    const [phone, setMobile] = react.useState('');
  
    //define three states an applicattion will move through
    const [loading, setLoading] = react.useState(false);
    const [error, setError] = react.useState('');
    const [success, setSuccess] = react.useState('');

    // below is a function that will handle the submit action
    const handleSubmit = async(event) => {
        // below we prevent our site from reloading
        event.preventDefault();

        // update our loading hook that will be displayed to the users who are trying to register
        setLoading("Please wait...");
        setError('');
        setSuccess('');
    

        try{
            //create a formdata object that will enable you to capture the four details entered on the form
            const formdata = new FormData();

            //insert the four details 
            formdata.append('username', username);
            formdata.append('email', email);
            formdata.append('password', password);
            formdata.append('phone', phone);    

            // by use of axios, we access the method post
            const response =await axios.post("https://kbenkamotho.alwaysdata.net/api/signup", formdata, )

            //set back the loading book to default
            setLoading("");

            //just incase everything goes on well, update the success hook with a message
            setSuccess(response.data.message);

            //clear your hooks
            setUsername('');
            setEmail('');
            setPassword('');
            setMobile('');
        }
        catch (error) {
            //set back the loading hook to default
            setLoading("");
            //update the error hook with the error message
            setError(error.message);
        }
    }

    return (
        <div className='row justify-content-center at-4'>
            <div className="card col-md-6 shadow p-4">
                <h1 className='text-primary'>Sign Up</h1>

                <h5 className="text-warning">{loading}</h5>
                <h3 className="text-success"></h3>

                <form onSubmit={handleSubmit}>
                    <input type="text" 
                    placeholder='Enter the Username'
                    className='form-control'
                    value ={username}
                    onChange={(event) => setUsername(event.target.value)}
                    /> <br />

                    <input type="email" 
                    className='form-control' 
                    placeholder='Enter the Email Address' 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required /> <br />

                    <input type="password" 
                    className='form-control' 
                    placeholder='Enter the Password' 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    /> <br />

                    <input type="number"
                    placeholder='Enter the Mobile Number'
                    className='form-control'
                    value={phone}
                    onChange={(e) => setMobile(e.target.value)}
                    /> <br />

                   {/*} {phone} */}

                    <input type="button" value="Signup" className='btn btn-primary' />  
                    <br /> <br />
                    
                    Already have an account? <link to={'/signin'}>Sign In</link>
                                
                  </form>
            </div>
        </div>
    )
}

export default Signup;

//research on axios in react js