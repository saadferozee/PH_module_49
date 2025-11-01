import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import React, { useContext } from 'react';
import { auth } from '../Firebase/firebase.init';
import { Link } from 'react-router';
import UserInfoContext from '../Contexts/UserInfoContext';

const Register = () => {

    const { setUser } = useContext(UserInfoContext);

    const handleRegister = e => {
        e.preventDefault();
        console.log('clicked');

        // collecting values
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        // user register procedure
        createUserWithEmailAndPassword(auth, email, password)
            .then(credentials => {
                const user = credentials.user;
                updateProfile(user, { displayName: name })
                    .then(() => {
                        setUser(user)
                        console.log('user registered', user.displayName);
                    })
            })
            .catch(error => {
                console.log(error);
            })
    }

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content w-[65%] flex-col lg:flex-row-reverse">
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body w-full">
                        <form onSubmit={handleRegister}>
                            <fieldset className="fieldset">
                                <label className="label">Name</label>
                                <input type="text" className="input" name='name' placeholder="Name" required />
                                <label className="label">Email</label>
                                <input type="email" className="input" name='email' placeholder="Email" required />
                                <label className="label">Password</label>
                                <input type="password" className="input" name='password' placeholder="Password" required />
                                {/* <div><a className="link link-hover">Forgot password?</a></div> */}
                                <button type='checkbox'>Accept Terms and Conditions</button>
                                <button className="btn btn-neutral mt-4">Login</button>
                                <p>Already have an account ? please <Link to={'/login'} className='text-blue-400 underline'>Login</Link></p>
                            </fieldset>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;