import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setMinutesLeft(null);
      return;
    }
    let active = true;
    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token);
      if (active) {
        setMinutesLeft(Math.round((payload.exp * 1000 - Date.now()) / 60000));
      }
    });
    return () => {
      active = false;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {minutesLeft !== null && <Text style={styles.meta}>Token expires in {minutesLeft} min</Text>}
      <Pressable
        onPress={() => signOutUser()}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 6,
  },
  meta: {
    fontSize: 16,
    color: '#626267',
  },
  button: {
    minHeight: 44,
    marginTop: 20,
    borderRadius: 10,
    backgroundColor: '#005BB5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});
