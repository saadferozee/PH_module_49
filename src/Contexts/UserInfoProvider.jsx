import React, { useState } from 'react';
import UserInfoContext from './UserInfoContext';

const UserInfoProvider = ({ children }) => {

    const [user, setUser] = useState(false);


    return (
        <div>
            <UserInfoContext.Provider value={{user, setUser}}>
                {children}
            </UserInfoContext.Provider>
        </div>
    );
};

export default UserInfoProvider;