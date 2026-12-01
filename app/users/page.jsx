import React from 'react';
import UserCard from '../../components/UserCard';

const Userspage = async() => {

const res = await fetch(`http://localhost:5000/users`)
const users = await res.json()

    return (
        <div>
            <h2> Users:{users.length}</h2>
             
            <div className='grid grid-cols-3 gap-10 '>
         {users.map(users => <UserCard key={users._id} users={users}></UserCard>)}
            </div>

        </div>
    );
};

export default Userspage;