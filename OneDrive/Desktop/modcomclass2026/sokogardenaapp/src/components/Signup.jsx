import react from 'react'
import { Link } from 'react-router-dom';

const Signup = () => {
    //initialise the hooks
    const [username, setUsername] = react.useState('');
    const [email, setEmail] = react.useState('');
    const [password, setPassword] = react.useState('');
    const [phone, setMobile] = react.useState('');
  


    return (
        <div className='row justify-content-center at-4'>
            <div className="card col-md-6 shadow p-4">
                <h1 className='text-primary'>Sign Up</h1>

                <form>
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