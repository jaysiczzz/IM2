export default function changePassword() {
    return (  
        <div>
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
  <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border border-gray-300">
    <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Change Password</h1>

    <label htmlFor="email" className="block text-base font-medium text-gray-700 mb-1"> Old Password</label>
    <input
      type="text"
      id="email"
      className="mb-6 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
    />
    <label htmlFor="email" className="block text-base font-medium text-gray-700 mb-1">New Password</label>
    <input
      type="text"
      id="email"
      className="mb-6 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
    />
    <label htmlFor="email" className="block text-base font-medium text-gray-700 mb-1">Confirm Password</label>
    <input
      type="text"
      id="email"
      className="mb-6 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
    />

    <div className="flex flex-col gap-3">
     
        <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">Change Password</button>
      
      <a href="homepage">
        <button className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700 transition">Back to HomePage</button>
      </a>
    </div>
  </div>
</div>
        </div>    
    );
}
