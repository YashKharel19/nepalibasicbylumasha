import React, { useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { Audio } from 'expo-av';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import FlagOnPole from '../components/FlagOnPole';
import { useRouter } from 'expo-router';

export default function MenuPage() {
    const router = useRouter();
    const soundRef = useRef<Audio.Sound | null>(null);
    const redOrangeColors = ['#fff'];
    const playBackgroundMusic = async () => {
        try {
            const { sound } = await Audio.Sound.createAsync(
                require('../assets/sounds/kidsmusic2.mp3'),
                { shouldPlay: true, isLooping: true, volume: 0.7 }
            );
            soundRef.current = sound;
        } catch (error) {
            console.log('Error playing sound:', error);
        }
    };

    const stopBackgroundMusic = async () => {
        if (soundRef.current) {
            await soundRef.current.stopAsync();
            await soundRef.current.unloadAsync();
            soundRef.current = null;
        }
    };

    useFocusEffect(
        useCallback(() => {
            playBackgroundMusic();
            return () => stopBackgroundMusic();
        }, [])
    );

    const goToFlashcards = async (category: 'alphabets' | 'numbers') => {
        await stopBackgroundMusic();
        router.push(`/flashcards?category=${category}`);
    };

    const renderLine = (text: string) => (
        <View
            style={{ flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' }}
        >
            {text.split('').map((char, index) => (
                <Text
                    key={index}
                    style={{
                        fontSize: 36,
                        fontWeight: 'bold',
                        fontFamily: 'Comic Sans MS',
                        color: redOrangeColors[index % redOrangeColors.length],
                    }}
                >
                    {char}
                </Text>
            ))}
        </View>
    );

    return (
        <ImageBackground
            source={require('../assets/images/menupage.png')}
            resizeMode="stretch"
            className="flex-1"
        >
            <SafeAreaView className="flex-1 justify-between px-4">
                <View className="mt-14 space-y-2">
                    {renderLine(`Learn`)}
                    {renderLine(`Nepali`)}
                    {renderLine(`Alphabets`)}
                    {renderLine(`and Numbers`)}
                </View>

                {/* Alphabets Button */}
                <View className="mb-10 space-y-4 items-center">
                    {/* Alphabets Button */}
                    <TouchableOpacity
                        onPress={() => goToFlashcards('alphabets')}
                        className="bg-lang-orange px-8 py-4 rounded-2xl w-[80%] shadow mb-2"
                    >
                        <Text className="text-white text-lg font-bold text-center">
                            Alphabets
                        </Text>
                    </TouchableOpacity>

                    {/* Numbers Button */}
                    <TouchableOpacity
                        onPress={() => goToFlashcards('numbers')}
                        className="bg-lang-orange px-8 py-4 rounded-2xl w-[80%] shadow"
                    >
                        <Text className="text-white text-lg font-bold text-center">
                            Numbers
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ImageBackground>
    );
}
