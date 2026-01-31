import { Image } from 'expo-image';
import { Platform, StyleSheet, TextInput, Button, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#62c2e0', dark: '#0ae2c5' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedText type='default'>Welcome to my first project!</ThemedText>
<ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
           
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        
      </ThemedView>
      <ThemedView style={styles.inputContainer}>
        <Image
          source={require('@/assets/images/MAMBO.jpg')}
          style={styles.mamboImage}
          contentFit="cover"
        />
        <TextInput
          style={styles.textInput}
          placeholder="Type a message..."
          placeholderTextColor="#666"
        />
        <ThemedView style={styles.buttonRow}>
          <View style={styles.buttonWrapper}>
            <Button title="Cancel" onPress={() => alert('Cancel pressed')} />
          </View>
          <View style={styles.buttonWrapper}>
            <Button color="#B24A57" title="Submit" onPress={() => alert('Message Sent')} />
          </View>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  inputContainer: {
    gap: 8,
    marginTop: 12,
    marginBottom: 24,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  buttonWrapper: {
    minWidth: 120,
  },
  mamboImage: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    backgroundColor: '#000000',
  },
});
