export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Boom Assets Market</h1>
        <ul className="flex space-x-6">
          {['Home','Why Us','Products','Contact'].map(item => (
            <li key={item}><a href={`/${item.toLowerCase().replace(' ','')}`} className="hover:text-blue-600">{item}</a></li>
          ))}
        </ul>
        <div className="space-x-4">
          <button className="px-4 py-1 bg-blue-600 text-white rounded">Login</button>
          <button className="px-4 py-1 border border-blue-600 rounded">Sign Up</button>
        </div>
      </div>
    </nav>
  );
}
