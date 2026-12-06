import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';

type ChatPanelProps = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();
  const [text, setText] = useState('');
  const trimmed = text.trim();

  useEffect(() => {
    askNotificationPermission();
  }, []);

  const onSend = () => {
    if (trimmed.length === 0) {
      return;
    }
    try {
      sendMessage(eventId, trimmed).catch(() => {});
      setText('');
    } catch {
      router.push('/login');
    }
  };

  let statusText: string | null = null;
  if (status === 'connecting') {
    statusText = 'Connecting';
  } else if (status === 'error') {
    statusText = 'Chat unavailable';
  } else if (messages.length === 0) {
    statusText = 'No messages yet';
  }

  const newestFirst = [...messages].reverse();

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Live chat</Text>
      {user ? (
        <>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Write a message"
            maxLength={200}
            onSubmitEditing={onSend}
            returnKeyType="send"
          />
          <Pressable
            onPress={onSend}
            disabled={trimmed.length === 0}
            style={({ pressed }) => [
              styles.button,
              trimmed.length === 0 && styles.buttonDisabled,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable
          onPress={() => router.push('/login')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Sign in to chat</Text>
        </Pressable>
      )}
      {statusText !== null && <Text style={styles.status}>{statusText}</Text>}
      {newestFirst.map((m) => (
        <Text key={m.id} style={styles.message}>
          {m.author}: {m.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  button: {
    marginTop: 10,
    minHeight: 44,
    borderRadius: 10,
    backgroundColor: '#005BB5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#9bb8d6',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  status: {
    marginTop: 12,
    fontSize: 15,
    color: '#626267',
  },
  message: {
    marginTop: 10,
    fontSize: 16,
  },
});
