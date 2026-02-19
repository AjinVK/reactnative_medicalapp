import React from 'react';
import { router } from 'expo-router';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '../ui/icon-symbol';
import { Entypo, Ionicons } from '@expo/vector-icons';

export default function Educational() {
    const pollutionSources = [
        "Vehicle exhaust (cars, trucks, buses)",
        "Industrial factories and power plants",
        "Burning fuel (coal, wood, oil)",
        "Wildfires and dust storms",
        "Household smoke (cooking, heating)",
    ];

    return (
        <SafeAreaView className='flex-1 bg-[white] px-4'>
            <View className='mt-[10px] mb-5 flex-row items-center justify-between'>
                <Pressable className="active:opacity-70" onPress={router.back}>
                    <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
                </Pressable>

                <IconSymbol name={"search.outline"} size={20} color={'black'} />
            </View>

            <View className="w-full h-[1px] bg-[#E4E4E45C]" />

            <ScrollView showsVerticalScrollIndicator={false}>
                <Text className='text-[25px] font-bold text-center mt-[10px] mb-[10px]'>ASTHMA</Text>

                <View className='mb-[12px]'>
                    <View className='flex-row mb-[7px]'>
                        <Image source={require("@/assets/images/lungs.png")} />

                        <View className="flex-1 ml-[9px]">
                            <Text className='text-[20px] font-medium mb-[1px]'>DISEASE NAME</Text>
                            <Text className='text-[15px] text-[#716E6E] font-medium mb-[3px]'>DR. Name</Text>

                            <Text className='text-[10px] font-medium'>
                                1998-23 this disease is found by DR.Name that Lung diseases are
                                conditions that affect how well the lungs work. They can make it harder
                                to breathe, reduce the amount of oxygen the body receives, or cause
                                inflammation or damage to lung tissue.
                            </Text>
                        </View>
                    </View>

                    <Text className='text-[11px] font-normal'>
                        Lung diseases are conditions that affect how well a person can breathe and how
                        efficiently the lungs deliver oxygen to the body. These diseases can be caused
                        by infections, long-term exposure to harmful substances, genetic factors, or
                        inflammation in the airways and lung tissue.
                        Common lung diseases include asthma, COPD, pneumonia, bronchitis, pulmonary
                        fibrosis, and lung cancer. Symptoms often involve shortness of breath, chronic
                        cough, wheezing, chest tightness, and fatigue. In more serious cases, people may
                        experience bluish lips, rapid breathing, or coughing up blood.
                        Diagnosis usually involves tests like chest X-rays, CT scans, lung function
                        tests, and blood oxygen checks. Treatments vary depending on the condition, but
                        often include inhalers, medications, oxygen therapy, lifestyle changes, and
                        sometimes surgery.
                    </Text>
                </View>

                <View className='mb-16'>
                    <View className='flex-row items-center mb-2'>
                        <Ionicons name="arrow-forward" size={18} color="black" />

                        <Text className='text-[18px] font-semibold ml-[3px]'>Reason</Text>
                    </View>

                    <View className='flex-row mb-[7px]'>
                        <View className="flex-1 mt-2">
                            {pollutionSources.map((item, index) => (
                                <View key={index} className="flex-row mb-2">
                                    <Text className="mr-2">•</Text>
                                    <Text className="flex-1 text-[11px] text-[#00]">
                                        {item}
                                    </Text>
                                </View>
                            ))}
                        </View>

                        <Image source={require("@/assets/images/factory.png")} />
                    </View>

                    <Text className='text-[11px]'>
                        Pollution is the introduction of harmful substances into the environment that
                        negatively affect air, water, soil, living organisms, and human health. It
                        comes from many sources, including vehicles, factories, waste disposal,
                        chemicals, and everyday human activities. Air pollution—caused by smoke,
                        exhaust, and industrial emissions—is one of the most harmful because it
                        directly affects the lungs and makes breathing difficult. Pollution can cause
                        serious health problems such as respiratory diseases, heart issues, allergies,
                        and infections. It also damages ecosystems, harms wildlife, contributes to
                        climate change, and reduces overall quality of life.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
