import { Image } from 'expo-image';
import React, { useRef, useState, useEffect } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  Pressable,
  Text,
  Animated,
} from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      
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

      {/* Button grid: default, long-press, swipe, hold-to-fill */}
      <ThemedView style={styles.gridContainer}>
        <ThemedView style={styles.gridRow}>
          <Pressable
            style={styles.gridButton}
            onPress={() => alert('Default press')}
          >
            <Text style={styles.gridButtonText}>Press</Text>
          </Pressable>

          <Pressable
            style={styles.gridButton}
            onLongPress={() => alert('Long press detected')}
            delayLongPress={500}
          >
            <Text style={styles.gridButtonText}>Long Press</Text>
          </Pressable>
        </ThemedView>

        <ThemedView style={styles.gridRow}>
          <SwipeArea />
          <HoldToFill />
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
  gridContainer: {
    marginTop: 16,
    gap: 12,
    paddingHorizontal: 8,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  gridButton: {
    flex: 1,
    height: 64,
    marginHorizontal: 6,
    borderRadius: 10,
    backgroundColor: '#F6E7E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridButtonText: {
    fontSize: 16,
    color: '#6E1E26',
    textAlign: 'center',
    fontWeight: '600',
  },
});

function SwipeArea() {
  const [count, setCount] = useState(0);

  const onPress = () => {
    setCount((prev) => {
      const next = prev + 1;
      if (next >= 10) {
        alert('Reached 10 — resetting counter');
        return 0;
      }
      return next;
    });
  };

  return (
    <Pressable style={[styles.gridButton, { minHeight: 64 }]} onPress={onPress}>
      <Text style={styles.gridButtonText}>{`Count: ${count}`}</Text>
    </Pressable>
  );
}

function HoldToFill() {
  const progress = useRef(new Animated.Value(0)).current;
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);
  const duration = 1400;

  useEffect(() => {
    const id = progress.addListener(({ value }) => {
      if (value >= 1 && !doneRef.current) {
        doneRef.current = true;
        setDone(true);
        alert('Hold complete');
        Animated.timing(progress, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }).start(() => {
          setDone(false);
          doneRef.current = false;
        });
      }
    });
    return () => progress.removeListener(id);
  }, [progress]);

  const onPressIn = () => {
    setDone(false);
    Animated.timing(progress, {
      toValue: 1,
      duration,
      useNativeDriver: false,
    }).start();
  };

  const onPressOut = () => {
    if (!doneRef.current) {
      Animated.timing(progress, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  };

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut} style={styles.gridButton}>
      <View style={{ width: '100%', height: '100%', justifyContent: 'center' }}>
        <Text style={styles.gridButtonText}>{done ? 'Done' : 'Hold to fill'}</Text>
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 6, backgroundColor: '#eee', borderRadius: 6 }}>
          <Animated.View style={{ height: 6, backgroundColor: '#B24A57', borderRadius: 6, width }} />
        </View>
      </View>
    </Pressable>
  );
}
