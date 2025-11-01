import { signInWithEmailAndPassword } from 'firebase/auth';
import React from 'react';
import { Link, NavLink } from 'react-router';
import { auth } from '../Firebase/firebase.init';

const Login = () => {

    const handleLogin = e => {
        e.preventDefault();

        // collecting values 
        const email = e.target.email.value;
        const password = e.target.password.value;

        // user login procedure 
        signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            console.log('user Logged In');
        })
        .catch(error => {
            console.log(error);
        })
    }

    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content w-[65%] flex-col lg:flex-row-reverse">

                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <form onSubmit={handleLogin}>
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input type="email" className="input" name='email' placeholder="Email" />
                                    <label className="label">Password</label>
                                    <input type="password" className="input" name='password' placeholder="Password" />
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