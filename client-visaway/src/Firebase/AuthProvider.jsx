import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import {auth} from "../Firebase/firebase.init"

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const googleProvider = new GoogleAuthProvider();

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // console.log(user);
        setUser(user);
        setIsLoading(true);
      }
    });
  }, []);

  // Register New User (1)
  const createUser = async (name, email, password, imgUrl) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log(userCredential);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: name,
        photoURL: imgUrl,
      })
      
      setUser(user);
      return user;
    } catch (error) {
      console.log("Error", error);
    } finally {
      setIsLoading(true);
    }
  };

  // Forgot Password (1 to 2)
  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  // Login with Email&Pass (2#1)
  const logInToUser = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      setUser(user);
      return user;
    } catch (error) {
      console.log("Error", error);
    } finally {
      setIsLoading(true);
    }
  };

  // Login with Google (2#2)
  const logInWithGoogle = async () => {
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      const user = userCredential.user;
      setUser(user);
      return user;
    } catch (error) {
      console.log("Error", error);
    } finally {
      setIsLoading(true)
    }
  };

  // Log out (3)
  const logOutFromUser = () => {
    setIsLoading(true)
    signOut(auth)
      .then(() => {
        setUser(null);
        window.location.reload();
      })
      .catch((error) => console.log("Error", error));
  };

  const value = {
    createUser,
    resetPassword,
    logInToUser,
    logInWithGoogle,
    logOutFromUser,
    isLoading,
    user,
  };

  return (
    <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
  )
};

export default AuthProvider;
