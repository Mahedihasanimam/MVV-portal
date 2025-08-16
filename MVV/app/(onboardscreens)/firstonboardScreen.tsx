import React, { useState } from 'react';
import {
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import tw from 'twrnc';

export default function OnboardingScreens() {
  // State to manage form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // State to manage success message visibility
  const [successMessage, setSuccessMessage] = useState(false);
  // State to toggle password visibility
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  /**
   * Handles the login action, logs credentials, and displays a success message.
   */
  const handleLogin = () => {
    // Log the user's credentials to the console for demonstration
    console.log("Email:", email);
    console.log("Password:", password);

    // Show the success message and hide it after 3 seconds
    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
    }, 3000);
  };

  /**
   * Toggles the visibility of the password input.
   */
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: 'height' })}
        style={tw`flex-1 bg-[#F7F7F7] overflow-hidden rounded-[40px]`}
      >
      

        <ScrollView contentContainerStyle={tw`flex-grow px-4 mt-8 gap-14`}>
          {/* Success Message */}
          {successMessage && (
            <View style={tw`absolute top-20 w-full items-center z-10`}>
              <Text style={tw`bg-green-500 text-white p-3 rounded-md text-lg shadow-md`}>
                Login successful! Check the console.
              </Text>
            </View>
          )}

          <View style={tw`items-center gap-6`}>
            <Text style={[tw`text-[34px] font-medium text-[#001D01] text-center`, { fontFamily: 'IBM Plex Sans' }]}>Welcome to</Text>
            <View style={tw`items-center gap-4`}>
              <Image
                style={tw`w-[83px] h-[47px]`}
                source={require('../../assets/images/logo.png')}
              />
              <Text style={[tw`text-2xl font-medium text-[#000E0F] text-center font-bold`, { fontFamily: 'IBM Plex Sans' }]}>MVV portal</Text>
            </View>
          </View>

          <View style={tw`gap-6`}>
            <View style={tw`gap-2`}>
              <Text style={[tw`text-2xl font-medium text-[#000E0F]`, { fontFamily: 'IBM Plex Sans' }]}>Login to your account</Text>
              <Text style={[tw`text-[16px] font-normal text-[#2B3738]`, { fontFamily: 'IBM Plex Sans' }]}>
                Please enter your email & password to continue.
              </Text>
            </View>

            <View style={tw`gap-4`}>
              <View style={tw`gap-2`}>
                <Text style={[tw`text-xs font-medium text-[#2B3738]`, { fontFamily: 'IBM Plex Sans' }]}>Email</Text>
                <TextInput
                  style={tw`h-12 px-2 border-2 border-[rgba(0,14,15,0.1)]`}
                  placeholder="Enter your email address"
                  placeholderTextColor="#6B7374"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View style={tw`gap-2`}>
                <Text style={[tw`text-xs font-medium text-[#2B3738]`, { fontFamily: 'IBM Plex Sans' }]}>Password</Text>
                <View style={tw`flex-row items-center h-12 px-2 border-2 border-[rgba(0,14,15,0.1)]`}>
                  <TextInput
                    style={tw`flex-1`}
                    placeholder="Enter your password"
                    placeholderTextColor="#6B7374"
                    secureTextEntry={!isPasswordVisible}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity onPress={togglePasswordVisibility}>
                    <Text style={tw`text-sm text-gray-500 font-bold ml-2`}>
                      {isPasswordVisible ? 'Hide' : 'Show'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={tw`h-12 min-h-12 bg-[#001D01] rounded-sm justify-center items-center px-6`}
              onPress={handleLogin}
            >
              <Text style={[tw`text-[16px] text-white font-medium`, { fontFamily: 'IBM Plex Sans' }]}>Sign In</Text>
            </TouchableOpacity>
          </View>

          <View style={tw`items-center gap-4 mt-4`}>
            <Text style={[tw`text-lg font-medium text-black text-center`, { fontFamily: 'IBM Plex Sans' }]}>Go to our Website</Text>
            <TouchableOpacity style={tw`h-12 min-h-12 bg-[rgba(23,43,77,0.06)] justify-center items-center px-6`}>
              <Text style={[tw`text-[16px] text-[#001D01] font-medium`, { fontFamily: 'IBM Plex Sans' }]}>Instant Quote</Text>
            </TouchableOpacity>
          </View>
          <View style={[tw`mt-8 bottom-[21px] w-[134px] h-1.5 bg-black rounded-full`, { alignSelf: 'center' }]} />
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};
