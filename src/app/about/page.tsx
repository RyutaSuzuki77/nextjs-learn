export default async function About() {
    const res = await fetch('http://localhost:3000/api/users');
    const users = await res.json();
    
    return (
        <div>
            <h1>About Page</h1>
            <ul>
                {users.map((user: { id: number, name: string}) =>(
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    )
}