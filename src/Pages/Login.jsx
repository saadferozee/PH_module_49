import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { auth } from '../Firebase/firebase.init';
import UserInfoContext from '../Contexts/UserInfoContext';

const Login = () => {

    const {setUser} = useContext(UserInfoContext);

    const handleLogin = e => {
        e.preventDefault();

        // collecting values 
        const email = e.target.email.value;
        const password = e.target.password.value;

        // user login procedure 
        signInWithEmailAndPassword(auth, email, password)
        .then(credentials => {
            const user = credentials.user;
            setUser(user);
            console.log('user Logged In', user);
        })
        .catch(error => {
            console.log(error);
        })
    }

    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content w-[55%] flex-col lg:flex-row-reverse">
                    <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
                        <div className="card-body px-10">
                            <form onSubmit={handleLogin}>
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input type="email" className="input w-full" name='email' placeholder="Email" />
                                    <label className="label">Password</label>
                                    <input type="password" className="input w-full" name='password' placeholder="Password" />
                                    <div><a className="link link-hover">Forgot password?</a></div>
                                    <button className="btn btn-neutral mt-4">Login</button>
                                    <p>Don't have account ? please <Link to={'/register'} className='text-blue-400 underline'>Register</Link></p>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;