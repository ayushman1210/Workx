import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { AuthProvider } from "./libs/auth-context";

function RouteGuard({children}:React.ReactNode) {
  const router=useRouter();
  const isAuth=false;
  useEffect(()=>{
    if(!isAuth){
    router.replace('/Authentication');
    }
  })
  return <>{children}</>
}


export default function RootLayout() {
  return (
    <AuthProvider>
  <RouteGuard>
  <Stack>
    <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
    </Stack>
    </RouteGuard>
    </AuthProvider>
  )
}
