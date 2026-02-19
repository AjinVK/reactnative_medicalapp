// import { ThemedView } from "@/components/themed-view";
// import { Text, View } from "react-native";
// import { LineChart } from "react-native-gifted-charts";

// const MONTHS = ["Janas", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// export default function Chart() {
//     const now = new Date();
//     const currentMonthIndex = now.getMonth();
//     const currentYear = now.getFullYear();

//     const generateYearData = () => {
//         const data = [];

//         for (let i = 0; i < 12; i++) {
//             const monthName = MONTHS[i];
//             const value = i === currentMonthIndex
//                 ? 75
//                 : 30 + Math.floor(Math.random() * 50);

//             data.push({
//                 value: value,
//                 label: monthName,
//                 customDataPoint: i === currentMonthIndex
//                     ? () => (
//                         <View
//                             style={{
//                                 width: 9,
//                                 height: 9,
//                                 borderRadius: 10,
//                                 backgroundColor: "#FF3B3B",
//                             }}
//                         />
//                     )
//                     : undefined,
//                 dataPointText: i === currentMonthIndex ? `${value}` : undefined,
//                 hideDataPoint: i !== currentMonthIndex,
//             });
//         }

//         return data;
//     };

//     const lineData = generateYearData();

//     const formattedMonthYearDate = `${now.toLocaleString("en-US", {
//         month: "short",
//     })} - ${now.getFullYear()}/${now.getDate()}`;

//     return (
//         <ThemedView style={{ paddingHorizontal: 16 }}>
//             <View className="bg-[#E9F7FF] p-[15px] mb-[20px] rounded-[9px]">

//                 <Text className="text-[15px] font-medium mb-[10px]">{formattedMonthYearDate}</Text>

//                 <View className="bg-[white] rounded-[13px] p-[10px] overflow-hidden">
//                     <LineChart
//                         data={lineData}
//                         curved
//                         areaChart
//                         height={150}
//                         dataPointsColor="#FF3B3B"
//                         hideDataPoints={false}
//                         thickness={2}
//                         color="#FF3B3B"
//                         startFillColor="#FF3B3B"
//                         endFillColor="#FF3B3B"
//                         startOpacity={0.25}
//                         endOpacity={0.02}
//                         noOfSections={4}
//                         maxValue={100}
//                         yAxisThickness={1}
//                         xAxisThickness={1}
//                         yAxisColor="#E5E7EB"
//                         xAxisColor="#E5E7EB"
//                         rulesColor="#d5e6f253"
//                         rulesThickness={1}
//                         showVerticalLines={true}
//                         verticalLinesColor="#d5e6f253"
//                         verticalLinesThickness={1}
//                         xAxisLabelTextStyle={{ color: '#6B7280', fontSize: 12 }}
//                         yAxisTextStyle={{ color: '#6B7280', fontSize: 12 }}
//                         initialSpacing={20}
//                         endSpacing={20}
//                         showDataPointOnFocus={true}
//                         focusEnabled={true}
//                     />
//                 </View>
//             </View>
//         </ThemedView>
//     );
// }

import { ThemedView } from "@/components/themed-view";
import { useState } from "react";
import { Text, View } from "react-native";
import { LineChart } from "react-native-gifted-charts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Chart({ monthlyData }: { monthlyData?: number[] }) {
    const now = new Date();
    const currentMonthIndex = now.getMonth();
    const [selectedPoint, setSelectedPoint] = useState<{
        value: number;
        label: string;
    } | null>(null);

    const lineData = MONTHS.map((month, i) => {
        let value = 0;
        if (i > currentMonthIndex) value = 0;
        else if (i === currentMonthIndex) value = monthlyData?.[i] ?? 0;
        else value = monthlyData?.[i] ?? 0;
        // const isFuture = i > currentMonthIndex;

        return {
            // value: isFuture ? undefined : monthlyData?.[i] ?? 0,
            value,
            label: month,
            customDataPoint:
                i === currentMonthIndex
                    ? () => (
                        <View
                            style={{
                                width: 9,
                                height: 9,
                                borderRadius: 10,
                                backgroundColor: "#FF3B3B",
                            }}
                        />
                    )
                    : undefined,
            dataPointText: i === currentMonthIndex ? `${value}` : undefined,
        };
    });

    const noOfSections = 4;
    const maxValue = 100;

    const yAxisLabelTexts = Array.from(
        { length: noOfSections + 1 },
        (_, i) => {
            const val = (maxValue / noOfSections) * i;
            return Number.isInteger(val) ? `${val}` : `${val.toFixed(1)}`;
        }
    );

    const formattedMonthYearDate = `${now.toLocaleString("en-US", { month: "short" })} - ${now.getFullYear()}/${now.getDate()}`;

    return (
        <ThemedView style={{ paddingHorizontal: 16 }}>
            <View className="bg-[#E9F7FF] p-[15px] mb-[20px] rounded-[9px]">
                <Text className="text-[15px] font-medium mb-[10px]">{formattedMonthYearDate}</Text>

                <View className="bg-[white] rounded-[13px] p-[10px] overflow-hidden">
                    <LineChart
                        data={lineData}
                        curved
                        areaChart
                        height={150}
                        hideDataPoints={false}
                        noOfSections={4}
                        maxValue={100}
                        yAxisThickness={1}
                        xAxisThickness={1}
                        focusEnabled
                        showDataPointOnFocus
                        onFocus={(item: any) => {
                            setSelectedPoint({
                                value: item.value,
                                label: item.label,
                            });
                        }}
                        // dataPointLabelComponent={(item: any) => {
                        //     if (item.value == null) return null;

                        //     return (
                        //         <Text style={{ color: "#FF3B3B", fontSize: 10, fontWeight: "600" }}>
                        //             {item.value}
                        //         </Text>
                        //     );
                        // }}
                        color="#FF3B3B"
                        yAxisColor="#E5E7EB"
                        xAxisColor="#E5E7EB"
                        rulesColor="#d5e6f253"
                        rulesThickness={1}
                        showVerticalLines={true}
                        verticalLinesColor="#d5e6f253"
                        verticalLinesThickness={1}
                        xAxisLabelTextStyle={{ color: '#6B7280', fontSize: 12 }}
                        yAxisTextStyle={{ color: '#6B7280', fontSize: 12 }}
                        initialSpacing={20}
                        endSpacing={20}
                        startFillColor="#FF3B3B"
                        endFillColor="#FF3B3B"
                        startOpacity={0.25}
                        endOpacity={0.02}
                        yAxisLabelTexts={yAxisLabelTexts}
                    />
                </View>
            </View>
        </ThemedView>
    );
}

