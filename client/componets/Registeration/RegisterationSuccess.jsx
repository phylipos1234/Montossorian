import Link from "next/link"

const RegisterationSuccess = ({user}) => {
    return (
      <div className=" mx-auto bg-white p-8 rounded-lg shadow-lg font-Poppins">
        <h1 className="text-2xl font-bold text-green-600 mb-4">Registration Successful</h1>
        
        {/* User Information */}
        <div className="flex items-center mb-6">
          <img 
            src={user.profilePicture} 
            alt="User Profile" 
            className="w-24 h-24 rounded-full mr-4"
          />
          <div>
            <h2 className="text-lg font-semibold text-gray-800">{user.firstName} {user.lastName}</h2>
            <p className="bg-[#dfca05] text-red-400 text-sm font-medium rounded-full px-3 py-1">
              Pending
            </p>
          </div>
        </div>
        
        <h2 className="text-lg font-medium text-gray-700 mb-2">
          Thank you for registering with us. Your account is pending, please wait for confirmation.
        </h2>
        <p className="text-gray-600 mb-4">
          Please check your/parent email for the account status.
        </p>
        <h2 className="text-lg font-medium text-gray-700 mb-2">
          You can check your account status using the following credentials:
        </h2>
        <p className="text-gray-800 font-semibold">Username: <span className="font-normal">{user.userName}</span></p>
        <p className="text-gray-800 font-semibold mb-4">Password: <span className="font-normal">{user.tempPassword}</span></p>
        <p className="text-red-600 font-medium mb-6">
          Please keep the above credentials to yourself.
        </p>
  
        <div className="flex justify-between">
        <Link href="/login">

          <button className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Login
          </button>
          </Link>
          <Link href="/">
          <button className="bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500">
            Home
          </button>
          </Link>
        </div>
      </div>
    )
  }
  
  export default RegisterationSuccess
  