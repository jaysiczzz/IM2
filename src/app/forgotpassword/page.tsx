import { Button } from "@/components/ui/button";

 const ForgotPassword = () => {

 const ButtonClicked = () => {
    alert("Button Clicked");
  }

  return (
<div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
  <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border border-gray-300">
    <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Forgot Password</h1>

    <p className="text-center text-gray-600 mb-2">Find Your Account</p>
    <label htmlFor="email" className="block text-base font-medium text-gray-700 mb-1">Enter Your Email</label>
    <input
      type="text"
      id="email"
      className="mb-6 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
    />

    <div className="flex flex-col gap-3">
     
        <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">Send Reset Link</button>
      
      <a href="/login">
        <button className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700 transition">Cancel</button>
      </a>
    </div>
  </div>
</div>

   
  )

}

export default ForgotPassword;