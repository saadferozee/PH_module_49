import React from 'react';
import { Outlet } from "react-router";
import Navbar from './Navbar';
import UserInfoProvider from '../Contexts/UserInfoProvider';


const Root = () => {

    return (
        <div>
            <UserInfoProvider>
                <Navbar></Navbar>
                <Outlet></Outlet>
            </UserInfoProvider>
        </div>
    );
};

export default Root;