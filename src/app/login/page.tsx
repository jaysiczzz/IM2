import { Button } from "@/components/ui/button";



export default function Home() {
  return (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
  <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border border-gray-300">
    <h1 className="text-3xl font-bold text-center mb-6">Login Page</h1>

    <div className="mb-4">
      <label htmlFor="email" className="block text-base font-medium text-gray-700">Email:</label>
      <input
        type="text"
        id="email"
        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

    <div className="mb-6">
      <label htmlFor="password" className="block text-base font-medium text-gray-700">Password:</label>
      <input
        type="password"
        id="password"
        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

    <div className="flex flex-col gap-3">
      <a href="/homepage">
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">Login</button>
      </a>
      <a href="/forgotpassword">
        <button className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700 transition">Forgot Password</button>
      </a>
      <a href="/createaccount">
        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">Create Account</button>
      </a>
    </div>
  </div>
</div>






  );
}
