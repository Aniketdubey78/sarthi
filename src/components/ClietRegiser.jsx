import React from 'react';
import welcome from '../assets/login.png';
// Note: Ensure Label, TextInput, Checkbox, Button, Link are imported from 'flowbite-react'
import { Label, TextInput, Checkbox, Button } from "flowbite-react";

function Registered() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row items-center">
                
                {/* LEFT SIDE: Content & Image */}
                <div className="w-full md:w-1/2 bg-blue-600 p-8 md:p-12 text-white flex flex-col justify-center items-center text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                        Register to Make Your Home <br/> with your Choice
                    </h1>
                    <img 
                        src={welcome} 
                        alt="registered" 
                        className="w-3/4 md:w-full max-w-sm drop-shadow-2xl transform hover:scale-105 transition-transform duration-300"
                    />
                </div>

                {/* RIGHT SIDE: Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
                        <p className="text-gray-500">Join us to start building your dream.</p>
                    </div>

                    <form className="flex flex-col gap-4">
                        <div>
                            <div className="mb-2 block">
                                <Label htmlFor="email2" value="Your email" />
                            </div>
                            <TextInput id="email2" type="email" placeholder="name@flowbite.com" required shadow />
                        </div>
                        <div>
                            <div className="mb-2 block">
                                <Label htmlFor="password2" value="Your password" />
                            </div>
                            <TextInput id="password2" type="password" required shadow />
                        </div>
                        <div>
                            <div className="mb-2 block">
                                <Label htmlFor="repeat-password" value="Repeat password" />
                            </div>
                            <TextInput id="repeat-password" type="password" required shadow />
                        </div>
                        <div className="flex items-center gap-2 my-2">
                            <Checkbox id="agree" />
                            <Label htmlFor="agree" className="flex">
                                I agree with the&nbsp;
                                <a href="#" className="text-blue-600 hover:underline font-medium">
                                    terms and conditions
                                </a>
                            </Label>
                        </div>
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 h-12 text-lg">
                            Register new account
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Registered;
