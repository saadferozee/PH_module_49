import React, { useState } from 'react';
import { Outlet } from "react-router";
import Navbar from './Navbar';
import UserInfoContext from '../Contexts/UserInfoContext';


const Root = () => {

    const [user, setUser] = useState(false);

    return (
        <div>
            <UserInfoContext.Provider value={{ user, setUser }}>
                <Navbar></Navbar>
                <Outlet></Outlet>
            </UserInfoContext.Provider>
        </div>
    );
};

export default Root;