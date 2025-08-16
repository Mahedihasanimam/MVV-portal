// NORMAL BOTTOM TABS ------------------------------------------



// import { Feather } from "@expo/vector-icons";
// import { usePathname, useRouter } from "expo-router";
// import React from "react";
// import { Text, TouchableOpacity, View } from "react-native";
// import tw from "twrnc"; // 1. Import twrnc
// import COLORS from "../constants/color";

// // Define your tabs with proper typing
// const tabs = [
//     { name: "/", label: "Home", icon: "home" },
//     { name: "/wallet", label: "Wallet", icon: "credit-card" },
//     { name: "/routes", label: "Routes", icon: "map" },
//     { name: "/notification", label: "Notification", icon: "bell" },
//     { name: "/profile", label: "Profile", icon: "user" },
// ] as const;

// export default function CustomTabBar() {
//     const router = useRouter();
//     const pathname = usePathname();

//     return (
//         // 2. Apply twrnc styles to the main container
//         // Note: `bg-primary` assumes 'primary' is a custom color in your tailwind.config.js
//         <View
//             style={tw`flex-row bg-primary border-t border-t-gray-300 py-[18px] justify-around items-center`}
//         >
//             {tabs.map((tab) => {
//                 const isActive = pathname === tab.name;

//                 return (
//                     <TouchableOpacity
//                         key={tab.name}
//                         onPress={() => router.push(tab.name)}
//                         // 3. Apply twrnc styles to each tab item
//                         style={tw`items-center justify-center`}
//                     >
//                         <Feather
//                             name={tab.icon}
//                             size={24}
//                             // The color prop can still use conditional logic
//                             color={isActive ? COLORS.white : COLORS.gray}
//                         />
//                         {isActive && (
//                             // 4. Apply twrnc styles to the active tab's text
//                             <Text style={tw`text-xs text-white mt-0.5 font-bold`}>
//                                 {tab.label}
//                             </Text>
//                         )}
//                     </TouchableOpacity>
//                 );
//             })}
//         </View>
//     );
// }






// ANIMATED BOTTOM TABS ------------------------------------------


import tw from "@/lib/tailwind";
import { Feather } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Dimensions, Pressable, View } from "react-native";
import Animated, {
    useAnimatedProps,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

const TABS = [
    { name: "/", icon: "home" },
    { name: "/wallet", icon: "briefcase" },
    { name: "/doctor", icon: "user" },
    { name: "/video", icon: "video" },
    { name: "/stats", icon: "bar-chart-2" },
] as const;

const { width } = Dimensions.get("window");
const TAB_BAR_HEIGHT = 94;
const TAB_WIDTH = width / TABS.length;

const AnimatedPath = Animated.createAnimatedComponent(Path);

export default function CustomTabBar() {
    const router = useRouter();
    const pathname = usePathname();
    const activeIndex = TABS.findIndex((tab) => tab.name === pathname);

    const x = useSharedValue(activeIndex * TAB_WIDTH);

    useEffect(() => {
        const targetX = activeIndex * TAB_WIDTH;
        x.value = withSpring(targetX, {
            damping: 15,
            stiffness: 120,
        });
    }, [activeIndex, x]);

    const circleStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: x.value }],
        };
    });

    const animatedPath = useAnimatedProps(() => {
        const xPos = x.value + TAB_WIDTH / 2;
        const notchRadius = 35;
        const rightSide = xPos + notchRadius;
        const leftSide = xPos - notchRadius;

        // 1. Updated SVG path for a smoother, more pronounced curve
        return {
            d: `
        M0,20
        L${leftSide - 10},20
        C ${leftSide + 5},20 ${leftSide},${TAB_BAR_HEIGHT / 2.5} ${xPos},${TAB_BAR_HEIGHT / 2.5
                }
        C ${rightSide},${TAB_BAR_HEIGHT / 2.5} ${rightSide - 5},20 ${rightSide + 10
                },20
        L${width},20
        L${width},${TAB_BAR_HEIGHT}
        L0,${TAB_BAR_HEIGHT}
        Z
      `,
        };
    });

    return (
        <View style={tw`w-full absolute bottom-0 bg-transparent`}>
            <Svg width={width} height={TAB_BAR_HEIGHT}>
                <AnimatedPath fill={tw.color("primary")} animatedProps={animatedPath} />
            </Svg>

            <Animated.View
                style={[
                    tw`absolute  w-[${TAB_WIDTH}px] h-[${TAB_BAR_HEIGHT}px] items-center`,
                    circleStyle,
                ]}
            >
                {/* 2. Changed background to white to match your image */}
                <View
                    style={tw`w-14 h-14 bg-white  rounded-full items-center justify-center`}
                >
                    <Feather
                        name={TABS[activeIndex]?.icon || "home"}
                        size={30}
                        style={tw`text-primary`}
                    />
                </View>
            </Animated.View>

            <View style={tw`absolute top-0 left-0 flex-row`}>
                {TABS.map((tab, index) => {
                    const isActive = activeIndex === index;
                    return (
                        <Pressable
                            key={tab.name}
                            onPress={() => router.push(tab.name as any)}
                            style={tw`w-[${TAB_WIDTH}px] h-[${TAB_BAR_HEIGHT}px] items-center justify-center`}
                        >
                            {!isActive && (
                                <Feather name={tab.icon} size={24} style={tw`text-white`} />
                            )}
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}