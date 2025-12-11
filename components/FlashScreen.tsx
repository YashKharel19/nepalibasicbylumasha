import { View, Text, ImageBackground, Dimensions, TouchableOpacity } from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { Audio } from 'expo-av';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withDelay,
    Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { useRouter } from 'expo-router';

const letters = ['N', 'C', 'L'];

export default function FlashScreen() {
    const router = useRouter();

    const animatedLetters = letters.map(() => useSharedValue(0));
    const taglineOpacity = useSharedValue(0);
    const soundRef = useRef<Audio.Sound | null>(null);
    const [showButton, setShowButton] = useState(false);

    const screenHeight = Dimensions.get('window').height;

    const animatedStyles = animatedLetters.map((val) =>
        useAnimatedStyle(() => ({
            transform: [{ translateY: val.value }],
        }))
    );

    const taglineStyle = useAnimatedStyle(() => ({
        opacity: taglineOpacity.value,
    }));

    useEffect(() => {
        animateLetters();
        fadeInTagline();
        playBackgroundMusic();

        const timer = setTimeout(() => setShowButton(true), 2000);
        return () => clearTimeout(timer);
    }, []);

    const animateLetters = () => {
        animatedLetters.forEach((val, i) => {
            val.value = withDelay(
                i * 150,
                withRepeat(
                    withTiming(-12, { duration: 600, easing: Easing.inOut(Easing.sin) }),
                    -1,
                    true
                )
            );
        });
    };

    const fadeInTagline = () => {
        taglineOpacity.value = withTiming(1, { duration: 1500 });
    };

    const playBackgroundMusic = async () => {
        try {
            const { sound } = await Audio.Sound.createAsync(
                require('../assets/sounds/kidsmusic.mp3'),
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
            soundRef.current = null;
        }
    };

    const handleGetStarted = async () => {
        await stopBackgroundMusic();
        router.replace('/menu'); // ⭐ DIRECT TO MENU PAGE
    };

    const getColorForLetter = (letter: string) => {
        switch (letter) {
            case 'N':
                return 'text-lang-orange';
            case 'C':
                return 'text-lang-red';
            case 'L':
                return 'text-lang-yellow';
            default:
                return 'text-black';
        }
    };

    return (
        <ImageBackground
            source={require('../assets/images/Splashscreen.png')}
            resizeMode="cover"
            className="flex-1 justify-between items-center"
        >
            <View style={{ marginTop: screenHeight * 0.15 }} className="items-center">
                <View className="flex-row mb-2">
                    {letters.map((letter, index) => (
                        <Animated.Text
                            key={index}
                            style={animatedStyles[index]}
                            className={`text-4xl font-bold mx-1 ${getColorForLetter(letter)}`}
                        >
                            {letter}
                        </Animated.Text>
                    ))}
                </View>

                <Animated.View style={taglineStyle}>
                    <MaskedView
                        maskElement={
                            <View>
                                <Text className="text-2xl font-bold tracking-widest text-center">
                                    NEPALESE COMMUNITY
                                </Text>
                                <Text className="text-2xl font-bold tracking-widest" style={{ paddingLeft: 80 }}>
                                    OF LONDON
                                </Text>
                            </View>
                        }
                    >
                        <LinearGradient
                            colors={['#f79313', '#fbcd3c', '#f0665d', '#ff0000']}
                            start={[0, 0]}
                            end={[1, 1]}
                        >
                            <View>
                                <Text className="opacity-0 text-2xl font-bold tracking-widest text-center">NEPALESE COMMUNITY </Text>
                                <Text className="opacity-0 text-2xl font-bold tracking-widest" style={{ paddingLeft: 80 }}>
                                    OF LONDON
                                </Text>
                            </View>
                        </LinearGradient>
                    </MaskedView>
                </Animated.View>
            </View>

            {showButton && (
                <TouchableOpacity
                    onPress={handleGetStarted}
                    className="bg-lang-orange px-6 py-3 rounded-[15px] mt-20"
                >
                    <Text className="text-white text-2xl font-semibold">Get Started</Text>
                </TouchableOpacity>
            )}
            <View className='mb-5'>
                <Text className="text-white text-2xl font-semibold">Powered By Lumasha</Text>
            </View>

        </ImageBackground>
    );
}
