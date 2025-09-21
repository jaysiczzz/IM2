
export default function createaccount() {
    return (
   <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
  <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border border-gray-300">
    <a href="/login">
      <button className="mb-4 text-sm text-blue-600 hover:underline">← Back to Login</button>
    </a>

    <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Create Account</h1>

    
      <div>
        <label htmlFor="username" className="block text-base font-medium text-gray-700">Username:</label>
        <input
          type="text"
          id="username"
          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-base font-medium text-gray-700">Password:</label>
        <input
          type="password"
          id="password"
          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
        />
      </div>

      <div>
        <label htmlFor="contact" className="block text-base font-medium text-gray-700">Email or Number:</label>
        <input
          type="text"
          id="contact"
          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
        />
      </div>
        <a href="login">
      <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">
        Submit
      </button> 
      </a>
    
  </div>
</div>

);
    }   