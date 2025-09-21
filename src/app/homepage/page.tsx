

export default function HomePage() {
  return (
 <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 text-white px-4">
  <h1 className="text-5xl font-bold mb-10 text-red-300">Home Page</h1>

  <div className="flex flex-col gap-6 w-full max-w-sm">
    <a href="/login">
      <button className="w-full bg-red-600 py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition">Log Out</button>
    </a>
    <a href="ManageProfile">
      <button className="w-full bg-blue-600 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">Manage Profile</button>
    </a>
    <a href="/Settings">
      <button className="w-full bg-gray-800 py-3 rounded-lg text-lg font-semibold hover:bg-gray-900 transition">Settings</button>
    </a>
  </div>
</div>

      

    
  
  );
  
}