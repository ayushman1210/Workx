import { View, KeyboardAvoidingView, Platform, StyleSheet} from 'react-native'
import React,{useState} from 'react'
import {TextInput,Button, Text, useTheme} from 'react-native-paper'
import { useAuth } from '../libs/auth-context';
import { useRouter } from 'expo-router';

const Auth = () => {
  // states 
  const [isSignup,setIsSignup]=useState(false);
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState<string>('');
  const theme=useTheme();
  const router=useRouter();
  const {signIn, signUp}=useAuth();

//functions 
  const switchmode=()=>{
    setIsSignup(!isSignup);
  }

  const handleauth=async()=>{
    if(!email || !password){
      setError('Please fill all the fields');
      return;
    }

    if(password.length <6){setError('Password must be at least 6 characters long');
    return;}
    setError(null);

    if(signUp){
      const error=await signUp(email,password);
      if(error){setError(error); return; }
    }
    else{const error=await signIn(email,password); if(error){ setError(error); return; }}
    router.replace('/');
  }
// return statements 
  return (
   <KeyboardAvoidingView 
   behavior={Platform.OS==='ios' ? 'padding':'height'}  
   style={styles.container} >  
                                                                                                                                                                                                                                                                                                                                                                                                                                                 >
  <View
  style={styles.content}  >

  <Text 
    style={styles.title}
    variant="headlineMedium">
    {isSignup ? "Create Account" : "Welcome Back" }  
  </Text>

  <TextInput
     label="email"
     autoCapitalize="none" 
     keyboardType="email-address" 
     placeholder='samriddh@gmail.com'
      mode='outlined' 
       style={styles.input}
        onChangeText={setEmail}/>

     <TextInput
     label="Password"
     autoCapitalize="none" 
     secureTextEntry={true}
     placeholder='********'
      mode='outlined' 
       style={styles.input}
        onChangeText={setPassword}/>

      {error && <Text style={{color:theme.colors.error}}>{error}</Text>}

     <Button 
     mode='contained' 
     style={styles.button} 
     onPress={handleauth}>
      {isSignup ? "Sign-Up" : "Sign-In" } 
      </Button>

     <Button
      mode='text' 
      onPress={switchmode} 
      style={styles.switchbutton}> 
      {isSignup ? "Already have an Account sign-in" : "Dont have Account ? Sign-Up" } 
      </Button>

 </View>
 </KeyboardAvoidingView>
  )
}


const styles=StyleSheet.create({

container:{
  flex:1,
  backgroundColor:"#f5f5f5"
},

content:{
  flex:1,
  padding:16,
  justifyContent:'center',
},

title:{
textAlign:'center',
marginBottom:24,
},

input:{
  marginBottom:16,
},

button:{
  marginTop:8
},

switchbutton:{
marginBottom:16
},
})

export default Auth