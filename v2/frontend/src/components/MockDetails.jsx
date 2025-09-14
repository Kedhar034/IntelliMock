import React from 'react';
import { useState } from 'react';

export default function HeroSection() {

    const [formData, setForm] = useState({
        username: '',
        Role: '',
        experience: '',
    });

    const handleChange = (e) => {
        setForm({...formData, [e.target.name]: e.target.value,});
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.username || !formData.Role || !formData.experience) {
            alert("Please fill all the details");
            return;
        }

        const UserDetails = {
            username: formData.username,
            Role: formData.Role,
            experience: formData.experience,
        };

        try {
            const response = await fetch('http://localhost:8000/api/user-details', {
            method: 'POST',
            mode: 'cors',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(UserDetails)
            });

            const data = await response.json();

            if (response.ok) {
            alert("Session created! Redirecting...");
            
            localStorage.setItem("sessionId", data.sessionID);

            const params = new URLSearchParams({
              sessionId: data.sessionID,
              username: data.username,
              role: data.Role,
          }).toString();
            
            window.location.href =  `/chat?${params}`;
            } else {
            alert(data.error || "Something went wrong");
            }

        } catch (err) {
            console.error(err);
            alert("Server error. Try again later.");
        }
        };



  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side: image or video */}
      <div className="md:w-1/2 w-full flex items-center justify-center p-8 bg-black">
        {/* Example image or video */}
        {/* <img
          src="./download.jpg"
          alt="Brand Visual"
          className="rounded-2xl shadow-lg object-cover w-[320px] h-[320px] md:w-[6000px] md:h-[600px]"
        /> */}
        {/* Or use a <video> tag here for video */}
        <video autoPlay muted
          loop
          playsInline className="rounded-2xl shadow-2xl object-cover w-[320px] h-[320px] md:w-[6000px] md:h-[600px]">
            <source src="./video2.mp4" type="video/mp4" />
        </video>
      </div>
      
      {/* Right side: centered details */}
      <div className="md:w-1/2 h-100% flex flex-col items-center justify-center p-5 bg-black opacity-90"> 
        <form onSubmit={handleSubmit} className=" w-full max-w-md space-y-6">
            <h2 className="text-3xl  font-bold text-white mb-2 text-center">
            Enter Your Details
            </h2>
            <input 
            value={formData.username}
            onChange={handleChange}
            name="username"
            type="text"
            placeholder="Username"
            
            className="w-full p-3 color-black rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400"
            />

            <select
            className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400"
            defaultValue=""
            name="Role"
            onChange={handleChange}
            value={formData.Role}
            required
            >
            <option value="" disabled>Select Role</option>
            <optgroup label="Engineering Roles">
                <option value="frontend">Frontend Engineer</option>
                <option value="backend">Backend Engineer</option>
                <option value="sde">SDE</option>
                <option value="sde">DSA</option>
            </optgroup>
            <optgroup label="Other Roles">
                <option value="product">Product Manager</option>
                <option value="designer">Designer</option>
            </optgroup>
            </select>

            <input 
            type="number"
            placeholder="Years of Experience"
            name="experience"
            min="0"
            value={formData.experience}
            onChange={handleChange}
            className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400"
            />

            <button
            type="submit"
            className="w-full py-3 rounded-md bg-grey-200 text-white font-bold hover:scale-110 hover:bg-grey-200 hover:text-[#34D1BF]"
            >
            Submit
            </button>
        </form>
        </div>

    </div>
  );
}
