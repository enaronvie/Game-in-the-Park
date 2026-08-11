import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar } from 'react-native';
import { LandingPagePreview } from './src/pages/LandingPagePreview';
import { AboutUs } from './src/pages/AboutUs';
import { ContactUs } from './src/pages/ContactUs';
import { PrivacyPolicyScreen } from './src/pages/PrivacyPolicyScreen';
import { Footer } from './src/components/Footer';
import { ClusteredParkMap } from './src/components/ClusteredParkMap';
import { useActiveMapPins } from './src/hooks/useActiveMapPins';

type Route = 'landing' | 'map' | 'about' | 'privacy' | 'terms' | 'contact';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>('landing');
  const { pins } = useActiveMapPins();

  const handleNavigate = (route: 'about' | 'privacy' | 'terms' | 'contact' | 'map' | 'landing') => {
    setCurrentRoute(route as Route);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.mainContent}>
        {currentRoute === 'landing' && (
          <LandingPagePreview onNavigate={handleNavigate} />
        )}

        {currentRoute === 'map' && (
          <View style={styles.fullMapContainer}>
            <ClusteredParkMap pins={pins} />
            <Footer onNavigate={handleNavigate} />
          </View>
        )}

        {currentRoute === 'about' && (
          <View style={styles.pageWrapper}>
            <AboutUs />
            <Footer onNavigate={handleNavigate} />
          </View>
        )}

        {currentRoute === 'contact' && (
          <View style={styles.pageWrapper}>
            <ContactUs />
            <Footer onNavigate={handleNavigate} />
          </View>
        )}

        {currentRoute === 'privacy' && (
          <View style={styles.pageWrapper}>
            <PrivacyPolicyScreen />
            <Footer onNavigate={handleNavigate} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainContent: {
    flex: 1,
  },
  fullMapContainer: {
    flex: 1,
  },
  pageWrapper: {
    flex: 1,
  },
});
