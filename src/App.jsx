import {useState,useMemo,useCallback} from 'react';
import UserList from './components/UserList';

const initialUsers = [
  { id: 1, name: 'Maria' },
  { id: 2, name: 'Diana' },
  { id: 3, name: 'John' }
];

function App() {
  const [filter, setFilter] = useState('');
  const [userList] = useState(initialUsers);

  const filterUsers = useCallback((query, list) => {
    if (!query) return list;
    return list.filter(user =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
  }, []);

  const filteredUsers = useMemo(() => {
    return filterUsers(filter, userList);
  }, [filter, userList, filterUsers]);

  return (
    <div>
      <input type="text" onChange={(e) => setFilter(e.target.value)}/>
      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;