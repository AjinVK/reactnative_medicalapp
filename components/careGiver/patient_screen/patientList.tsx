import PatientTabs from "@/components/patient_tabs/patientTabs";
import SearchBar from "@/components/search-bar";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PatientCard, { Patient } from "./utils/PatientCard";
import FloatingButton from "./utils/floating-button";

const PATIENT_IMAGE =
    "https://cdn-icons-png.flaticon.com/512/861/861503.png";

const patients: Patient[] = [
    {
        id: "1",
        name: "Arjun Mohan",
        patientId: "65-740978",
        phone: "+91 8796567430",
        image: PATIENT_IMAGE,
    },
    {
        id: "2",
        name: "Rahul Kumar",
        patientId: "45-332112",
        phone: "+91 9876543210",
        image: PATIENT_IMAGE,
    },
];

export default function PatientList() {
    const navigation = useNavigation<any>();
    const [selectedTab, setSelectedTab] = useState("All");
    const [searchText, setSearchText] = useState("");
    const [page, setPage] = useState(1);
    const isFirstSearch = useRef(true);

    const handleBack = () => {
        if (navigation.canGoBack()) {
            router.back();
        } else {
            // router.replace("/(tabs)/care");
        }
    };

    const handleSelect = (tab: string) => {
        setSelectedTab(tab)
    };

    const handleDebounce = async (text: string) => {
        // console.log("Search:", text);
    };

    const handlePress = (item: Patient) => {
        // console.log("Pressed:", item);
        router.push({
            pathname: "/screen/PatientDashboardPage",
            params: {
                id: item.id,
                name: item.name,
                patientId: item.patientId,
                phone: item.phone,
                image: item.image,
            },
        });
    };

    return (
        <View className="flex-1 relative">
            <SafeAreaView edges={["top"]}>
                <View className="flex-row items-center px-4">
                    <Pressable onPress={handleBack}
                        className="w-[33px] h-[33px] bg-[#fff] rounded-full items-center justify-center mt-[10px] mb-[14px]">
                        <IconSymbol name={"arrow-left.fill"} color={""} />
                    </Pressable>
                    <View className="ml-[98px]">
                        <Text className="text-[20px] font-semibold">Patient’s list</Text>
                    </View>
                </View>
            </SafeAreaView>

            <View className="w-full h-[1px] bg-[#D9D9D9] mb-5" />
            <PatientTabs selected={selectedTab} onSelect={handleSelect} />

            <SearchBar value={searchText} onChangeText={setSearchText} onDebounce={(txt) => {
                if (isFirstSearch.current) {
                    isFirstSearch.current = false;
                    return;
                }
                setPage(1);
                handleDebounce(txt);
            }}
            />

            <FlatList
                data={patients}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <PatientCard item={item} onPress={handlePress} />
                )}
                showsVerticalScrollIndicator={false}
            />

            <FloatingButton />
        </View>
    );
}