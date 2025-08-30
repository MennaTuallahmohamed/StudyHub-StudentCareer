

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  getDocs,
  query,
  where,
  addDoc,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';


import { auth, db, storage } from '../firebaseConfig';


export const AuthService = {
  signUp: async (email: string, password: string): Promise<User> => {
    const res = await createUserWithEmailAndPassword(auth, email, password);

    
    await setDoc(doc(db, 'users', res.user.uid), {
      uid: res.user.uid,
      email,
      displayName: email.split('@')[0],
      photoURL: null,
      phone: null,
      location: null,
      createdAt: new Date(),
      appliedJobs: 0,
      coursesEnrolled: 0,
      sharedNotes: 0,
      downloads: 0,
      exercisesCompleted: 0,
      cvUploaded: false,
      cvDetails: null,
      registeredCourses: [],
      appliedJobsList: [],
      interestedJobs: [],
      skills: [],
    });

    return res.user;
  },

  signIn: async (email: string, password: string): Promise<User> => {
    const res = await signInWithEmailAndPassword(auth, email, password);
    return res.user;
  },

  signOut: async (): Promise<void> => {
    await signOut(auth);
  },

  onAuthChange: (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
  },
};


export const UserService = {
 
  getUserData: async (userId: string) => {
    const userDocRef = doc(db, 'users', userId);
    const userSnapshot = await getDoc(userDocRef);
    return userSnapshot.exists() ? { id: userSnapshot.id, ...userSnapshot.data() } : null;
  },

  
  getAllUsers: async () => {
    const usersCollectionRef = collection(db, 'users');
    const usersSnapshot = await getDocs(usersCollectionRef);
    return usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },


  incrementField: async (userId: string, field: string) => {
    const userDocRef = doc(db, 'users', userId);
    const userSnapshot = await getDoc(userDocRef);
    if (userSnapshot.exists()) {
      const data = userSnapshot.data();
      const currentValue = data[field] || 0;
      await updateDoc(userDocRef, { [field]: currentValue + 1 });
    }
  },

 
  updateUserField: async (userId: string, field: string, value: number) => {
    const userDocRef = doc(db, 'users', userId);
    await updateDoc(userDocRef, { [field]: value });
  },

 
  updateUserData: async (userId: string, data: Record<string, any>) => {
    const userDocRef = doc(db, 'users', userId);
    await updateDoc(userDocRef, data);
  },

  
  uploadProfileImage: async (userId: string, file: File): Promise<string> => {
    const storageRef = ref(storage, `profile-images/${userId}`);
    
    
    try {
      await deleteObject(storageRef);
    } catch (error) {
      // لو ما كانتش موجودة، متقلقش
    }

   
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);


    await updateDoc(doc(db, 'users', userId), { photoURL: downloadURL });

    
    const currentUser = auth.currentUser;
    if (currentUser && currentUser.uid === userId) {
      await updateProfile(currentUser, { photoURL: downloadURL });
    }

    return downloadURL;
  },

  
  deleteProfileImage: async (userId: string) => {
    const storageRef = ref(storage, `profile-images/${userId}`);
    try {
      await deleteObject(storageRef);
      await updateDoc(doc(db, 'users', userId), { photoURL: null });
    } catch (error) {
      console.error("Error deleting profile image:", error);
    }
  },
};


export const NotesService = {
  uploadNote: async (file: File, userId: string) => {
    const storageRef = ref(storage, `notes/${userId}/${file.name}`);
    await uploadBytes(storageRef, file);
    const fileURL = await getDownloadURL(storageRef);

    await addDoc(collection(db, 'notes'), {
      fileName: file.name,
      fileURL,
      userId,
      uploadedAt: new Date(),
      shared: false,
    });

   
    await UserService.incrementField(userId, 'downloads');
    return fileURL;
  },

  
};