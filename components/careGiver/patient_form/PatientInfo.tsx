import { IconSymbol } from "@/components/ui/icon-symbol";
import { router } from "expo-router";
import { useState } from "react";
import { Keyboard, Platform, Pressable, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import FormInput, { CustomDropdownField, DateRangePicker, FormTextArea } from "./forms/FormInput";
import MultiSelectDropdown from "@/components/careGiver/patient_form/forms/MultiDropDown";
import patientFormSchema from "@/app/utils/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Animated, Dimensions } from "react-native";
import { useRef } from "react";
import SaveIcon from "@/assets/careGiver/save.svg";
import { useNavigation } from "@react-navigation/native";


export default function PatientForm() {
    const navigation = useNavigation<any>();
    const [activeTab, setActiveTab] = useState<"patient" | "medication">("patient");
    const { control, setValue, formState: { errors } } = useForm<any>({
        resolver: yupResolver(patientFormSchema),
    });
    const [focusedInput, setFocusedInput] = useState<string | null>(null);
    const [showPicker, setShowPicker] = useState<any>({ visible: false });
    const [dob, setDob] = useState<Date | null>(null);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [dateError, setDateError] = useState<string | null>(null);
    const [containerWidth, setContainerWidth] = useState(0);
    const { width } = Dimensions.get("window");
    const translateX = useRef(new Animated.Value(0)).current;

    const handleBack = () => {
        if (navigation.canGoBack()) {
            router.back();
        } else {
            router.replace("/(tabs)/care");
        }
    };

    const goToStep = (step: "patient" | "medication") => {
        setActiveTab(step);

        Animated.timing(translateX, {
            toValue: step === "patient" ? 0 : -containerWidth,
            duration: 300,
            useNativeDriver: true,
        }).start();
    };

    const handleDateChange = (event: any, selectedDate?: Date) => {
        setShowPicker({ visible: false });

        if (event.type !== "set" || !selectedDate) return;

        if (focusedInput === "dob") {
            setDob(selectedDate);

            const today = new Date();
            let age = today.getFullYear() - selectedDate.getFullYear();
            const monthDiff = today.getMonth() - selectedDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < selectedDate.getDate())) {
                age--;
            }
            setValue("age", age.toString(), { shouldValidate: true });
        }

        if (focusedInput === "startDate") {
            setStartDate(selectedDate);
            setDateError(null);
        }

        if (focusedInput === "endDate") {
            if (startDate && selectedDate < startDate) {
                setDateError("End date cannot be earlier than start date");
                return;
            }

            setEndDate(selectedDate);
            setDateError(null);
        }

    };

    return (
        // <View className="h-full bg-white" >
        <SafeAreaView className="flex-1 bg-[white]">
            <View className="mt-[10px]">
                {/* <SafeAreaView edges={["top"]} className="mt-[10px]"> */}
                <View className="flex-row items-center px-4 mb-[15px]">
                    <Pressable onPress={handleBack}
                        className="w-[33px] h-[33px] bg-[#F2F2F2] items-center justify-center rounded-full active:opacity-70">
                        <IconSymbol name={"arrow-left.fill"} color={""} />
                    </Pressable>
                    <Text className="text-[20px] font-semibold ml-[90px]">Patient’s form</Text>
                </View>
                {/* </SafeAreaView> */}

                <View className="px-4">
                    <View className="w-full rounded-[13px] bg-[#F2F2F2]"
                        onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
                        style={{
                            overflow: "hidden",
                            height: activeTab === "patient" ? 710 : 755,
                        }}
                    >
                        <View className="items-center">
                            <View className="w-[216px] bg-white rounded-full flex-row mt-[35px] mb-[2px]">
                                <Pressable
                                    onPress={() => goToStep("patient")}
                                    className={`w-[108px] h-[38px] items-center justify-center rounded-full active:opacity-70 ${activeTab === "patient" ? "bg-[#1E5B91]" : "bg-white"
                                        }`}
                                >
                                    <Text
                                        className={`text-[15px] font-medium ${activeTab === "patient" ? "text-white" : "text-black"
                                            }`}
                                    >
                                        Patient info
                                    </Text>
                                </Pressable>

                                <Pressable
                                    onPress={() => goToStep("medication")}
                                    className={`w-[108px] h-[38px] items-center justify-center rounded-full active:opacity-70 ${activeTab === "medication" ? "bg-[#1E5B91]" : "bg-white"
                                        }`}
                                >
                                    <Text
                                        className={`text-[15px] font-medium ${activeTab === "medication" ? "text-white" : "text-black"
                                            }`}
                                    >
                                        Medication
                                    </Text>
                                </Pressable>
                            </View>
                        </View>

                        <Animated.View
                            style={{
                                flexDirection: "row",
                                width: width * 2,
                                transform: [{ translateX }],
                            }}>

                            {/* STEP-1 */}
                            <View
                                style={{
                                    width: containerWidth, height: Dimensions.get("window").height * 0.83
                                }}
                            >
                                <KeyboardAwareScrollView
                                    enableOnAndroid
                                    keyboardShouldPersistTaps="handled"
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={{ paddingBottom: 100 }}
                                >
                                    {/* <View> */}
                                    <Text className="text-[20px] font-semibold text-center mt-[34px] mb-[1px]">
                                        Patient’s personal info
                                    </Text>
                                    <Text className="text-[11px] font-medium text-[#908383] mb-[23px] text-center">
                                        Enter the patient’s details
                                    </Text>

                                    <View className="mb-9">
                                        {/* Patient Name */}
                                        <Controller
                                            control={control}
                                            name="patientName"
                                            render={({ field: { value, onChange, onBlur } }) => (
                                                <FormInput
                                                    label="Patient full name"
                                                    isRequired={false}
                                                    placeholder="Enter Patient full name"
                                                    icon={<IconSymbol name={"person.fill"} color={"black"} size={18} />}
                                                    value={value}
                                                    onChangeText={onChange}
                                                    onBlur={onBlur}
                                                    focused={focusedInput === "patientName"}
                                                    onFocus={() => setFocusedInput("patientName")}
                                                    onBlurInput={() => setFocusedInput(null)}
                                                    error={errors.patientName?.message as string | undefined}
                                                />
                                            )}
                                        />
                                        {/* Date of Birth */}
                                        <View className="flex-row">
                                            <View className="flex-[2.5]">
                                                <DateRangePicker
                                                    label={"Date of birth"}
                                                    date={dob}
                                                    fieldKey="dob"
                                                    className="w-[180px]"
                                                    focusedInput={focusedInput}
                                                    onPress={() => {
                                                        setFocusedInput("dob");
                                                        setShowPicker({ visible: true });
                                                    }}
                                                />
                                            </View>
                                            {/* Age */}
                                            <View className="flex-[2]">
                                                <Controller
                                                    control={control}
                                                    name="age"
                                                    render={({ field: { value } }) => (
                                                        <CustomDropdownField
                                                            label="Age"
                                                            placeholder="Age"
                                                            selectedValue={value}
                                                            disabled
                                                            items={
                                                                value
                                                                    ? [{ label: `${value}`, value }]
                                                                    : []
                                                            }
                                                            onValueChange={() => { }}
                                                        />
                                                    )}
                                                />
                                            </View>
                                        </View>
                                        {/* Phone Number-1 */}
                                        <Controller
                                            control={control}
                                            name="phoneNumber_1"
                                            render={({ field: { value, onChange, onBlur } }) => (
                                                <FormInput
                                                    label="Phone number - 1"
                                                    isRequired={false}
                                                    placeholder="Enter Phone number"
                                                    keyboardType="numeric"
                                                    icon={<IconSymbol name={"phone.fill"} color={"black"} size={19} />}
                                                    value={value}
                                                    onChangeText={onChange}
                                                    onBlur={onBlur}
                                                    focused={focusedInput === "phoneNumber_1"}
                                                    onFocus={() => setFocusedInput("phoneNumber_1")}
                                                    onBlurInput={() => setFocusedInput(null)}
                                                    error={errors.phoneNumber_1?.message as string | undefined}
                                                />
                                            )}
                                        />
                                        {/* Phone Number-2 */}
                                        <Controller
                                            control={control}
                                            name="phoneNumber_2"
                                            render={({ field: { value, onChange, onBlur } }) => (
                                                <FormInput
                                                    label="Phone number - 2"
                                                    isRequired={false}
                                                    placeholder="Enter Phone number"
                                                    keyboardType="numeric"
                                                    icon={<IconSymbol name={"phone.fill"} color={"black"} size={19} />}
                                                    value={value}
                                                    onChangeText={onChange}
                                                    onBlur={onBlur}
                                                    focused={focusedInput === "phoneNumber_2"}
                                                    onFocus={() => setFocusedInput("phoneNumber_2")}
                                                    onBlurInput={() => setFocusedInput(null)}
                                                    error={errors.phoneNumber_2?.message as string | undefined}
                                                />
                                            )}
                                        />
                                        {/* Address */}
                                        <Controller
                                            control={control}
                                            name="address"
                                            render={({ field: { value, onChange, onBlur } }) => (
                                                <FormInput
                                                    label="Address"
                                                    isRequired={false}
                                                    placeholder="Enter Address"
                                                    icon={<IconSymbol name={"location.fill"} color={"black"} size={18} />}
                                                    value={value}
                                                    onChangeText={onChange}
                                                    onBlur={onBlur}
                                                    focused={focusedInput === "address"}
                                                    onFocus={() => setFocusedInput("address")}
                                                    onBlurInput={() => setFocusedInput(null)}
                                                    error={errors.address?.message as string | undefined}
                                                />
                                            )}
                                        />
                                    </View>
                                    {/* </View> */}
                                    {/* Next Button */}
                                    <View className="mb-[36px] mx-[24px]">
                                        <Pressable onPress={() => goToStep("medication")}
                                            className="w-full h-[40px] bg-[#1E5B91] rounded-full flex-row gap-2 items-center justify-center active:opacity-70">
                                            <Text className="text-[15px] font-semibold text-[#fff]">Next</Text>
                                            <IconSymbol name={"arrow-forward.outline"} color={"white"} size={18} />
                                        </Pressable>
                                    </View>
                                </KeyboardAwareScrollView>
                            </View>

                            {/* STEP-2 */}
                            <View style={{ width: containerWidth, height: Dimensions.get("window").height * 0.81 }}>
                                <KeyboardAwareScrollView
                                    enableOnAndroid
                                    keyboardShouldPersistTaps="handled"
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={{ paddingBottom: 80 }}
                                >
                                    <Pressable onPress={() => { Keyboard.dismiss(); setFocusedInput(null); }}>
                                        <Text className="text-[20px] font-semibold text-center mt-[34px] mb-[1px]">
                                            Patient’s medication info
                                        </Text>
                                        <Text className="text-[11px] font-medium text-[#908383] mb-[23px] text-center">
                                            Enter the patient’s medication details
                                        </Text>

                                        <View className="mb-9">
                                            <View className="flex-row">
                                                {/* Patient Height */}
                                                <View className="w-[54%] -mr-[30px]">
                                                    <Controller
                                                        control={control}
                                                        name="patientHeight"
                                                        render={({ field: { value, onChange, onBlur } }) => (
                                                            <FormInput
                                                                label="Patient height"
                                                                isRequired={false}
                                                                placeholder="Height (cm)"
                                                                keyboardType="numeric"
                                                                icon={""}
                                                                value={value}
                                                                onChangeText={onChange}
                                                                onBlur={onBlur}
                                                                focused={focusedInput === "patientHeight"}
                                                                onFocus={() => setFocusedInput("patientHeight")}
                                                                onBlurInput={() => setFocusedInput(null)}
                                                                error={errors.patientHeight?.message as string | undefined}
                                                            />
                                                        )}
                                                    />
                                                </View>
                                                {/* Patient Weight */}
                                                <View className="w-[54%]">
                                                    <Controller
                                                        control={control}
                                                        name="patientWeight"
                                                        render={({ field: { value, onChange, onBlur } }) => (
                                                            <FormInput
                                                                label="Patient weight"
                                                                isRequired={false}
                                                                placeholder="Weight (kg)"
                                                                keyboardType="numeric"
                                                                icon={""}
                                                                value={value}
                                                                onChangeText={onChange}
                                                                onBlur={onBlur}
                                                                focused={focusedInput === "patientWeight"}
                                                                onFocus={() => setFocusedInput("patientWeight")}
                                                                onBlurInput={() => setFocusedInput(null)}
                                                                error={errors.patientWeight?.message as string | undefined}
                                                            />
                                                        )}
                                                    />
                                                </View>
                                            </View>

                                            <View className="flex-row">
                                                {/* Blood Type */}
                                                <View className="w-[54%] -mr-[30px]">
                                                    <Controller
                                                        control={control}
                                                        name="bloodType"
                                                        render={({ field: { value, onChange, onBlur } }) => (
                                                            <CustomDropdownField
                                                                label="Blood type"
                                                                placeholder="Blood"
                                                                selectedValue={value}
                                                                items={[
                                                                    { label: "A+", value: "A+" },
                                                                    { label: "A-", value: "A-" },
                                                                    { label: "B+", value: "B+" },
                                                                    { label: "B-", value: "B-" },
                                                                    { label: "O+", value: "O+" },
                                                                    { label: "O-", value: "O-" },
                                                                    { label: "AB+", value: "AB+" },
                                                                    { label: "AB-", value: "AB-" },
                                                                ]}
                                                                focused={focusedInput === "bloodType"}
                                                                onFocus={() => setFocusedInput("bloodType")}
                                                                onBlur={() => {
                                                                    setFocusedInput(null);
                                                                    onBlur();
                                                                }}
                                                                onValueChange={(val) => onChange(val)}
                                                                error={errors.bloodType?.message as string | undefined}
                                                            />
                                                        )}
                                                    />
                                                </View>

                                                {/* Gender */}
                                                <View className="w-[54%]">
                                                    <Controller
                                                        control={control}
                                                        name="gender"
                                                        render={({ field: { value, onChange, onBlur } }) => (
                                                            <CustomDropdownField
                                                                label="Gender"
                                                                placeholder="Gender"
                                                                selectedValue={value}
                                                                items={[
                                                                    { label: "Male", value: "male" },
                                                                    { label: "Female", value: "female" },
                                                                    { label: "Other", value: "other" },
                                                                ]}
                                                                focused={focusedInput === "gender"}
                                                                onFocus={() => setFocusedInput("gender")}
                                                                onBlur={() => {
                                                                    setFocusedInput(null);
                                                                    onBlur();
                                                                }}
                                                                onValueChange={(val) => onChange(val)}
                                                                error={errors.gender?.message as string | undefined}
                                                            />
                                                        )}
                                                    />
                                                </View>
                                            </View>

                                            {/* Medical Condition */}
                                            <Controller
                                                control={control}
                                                name="medicalCondition"
                                                render={({ field: { value, onChange, onBlur } }) => (
                                                    <CustomDropdownField
                                                        label="Medical condition"
                                                        placeholder="Select condition"
                                                        selectedValue={value}
                                                        items={[
                                                            { label: "Diabetes", value: "diabetes" },
                                                            { label: "Hypertension", value: "hypertension" },
                                                            { label: "Asthma", value: "asthma" },
                                                            { label: "Heart Disease", value: "heart_disease" },
                                                            { label: "None", value: "none" },
                                                        ]}
                                                        focused={focusedInput === "medicalCondition"}
                                                        onFocus={() => setFocusedInput("medicalCondition")}
                                                        onBlur={() => {
                                                            setFocusedInput(null);
                                                            onBlur();
                                                        }}
                                                        onValueChange={(val) => onChange(val)}
                                                        error={errors.medicalCondition?.message as string | undefined}
                                                    />
                                                )}
                                            />

                                            {/* Present medication’s */}
                                            <Controller
                                                control={control}
                                                name="presentMedication"
                                                defaultValue={[]}
                                                render={({ field: { value, onChange } }) => (
                                                    <MultiSelectDropdown
                                                        label="Present medication’s"
                                                        placeholder="Select medication’s"
                                                        values={value}
                                                        onChange={onChange}
                                                        items={[
                                                            { label: "Medicine 1", value: "medicine 1" },
                                                            { label: "Medicine 2", value: "medicine 2" },
                                                            { label: "Medicine 3", value: "medicine 3" },
                                                        ]}
                                                    />
                                                )}
                                            />

                                            <View className="flex-row">
                                                {/* Start Date */}
                                                <View className="w-[54%] -mr-[30px]">
                                                    <DateRangePicker
                                                        label={"Medication dose"}
                                                        placeholder="Start date"
                                                        date={startDate}
                                                        fieldKey="startDate"
                                                        focusedInput={focusedInput}
                                                        onPress={() => {
                                                            setFocusedInput("startDate");
                                                            setShowPicker({ visible: true });
                                                        }}
                                                    />
                                                </View>

                                                {/* End Date */}
                                                <View className="w-[54%]">
                                                    <DateRangePicker
                                                        label={""}
                                                        placeholder="End date"
                                                        date={endDate}
                                                        fieldKey="endDate"
                                                        focusedInput={focusedInput}
                                                        onPress={() => {
                                                            setFocusedInput("endDate");
                                                            setShowPicker({ visible: true });
                                                        }}
                                                    />
                                                    {dateError && (
                                                        <Text className="text-red-500 text-[10px] -mt-2 ml-2">
                                                            {dateError}
                                                        </Text>
                                                    )}
                                                </View>
                                            </View>

                                            {/* Details */}
                                            <Controller
                                                control={control}
                                                name="details"
                                                render={({ field: { value, onChange, onBlur } }) => (
                                                    <FormTextArea
                                                        label="Details"
                                                        isRequired={false}
                                                        placeholder="Fill the medication details"
                                                        icon={""}
                                                        value={value}
                                                        onChangeText={onChange}
                                                        onBlur={onBlur}
                                                        focused={focusedInput === "details"}
                                                        onFocus={() => setFocusedInput("details")}
                                                        onBlurInput={() => setFocusedInput(null)}
                                                        error={errors.details?.message as string | undefined}
                                                    />
                                                )}
                                            />
                                        </View>
                                    </Pressable>

                                    {/* Save Button */}
                                    <View className="mb-[36px] mx-[24px]">
                                        <Pressable onPress={() => goToStep("medication")}
                                            className="w-full h-[40px] bg-[#1E5B91] rounded-full flex-row gap-2 items-center justify-center active:opacity-70">
                                            <SaveIcon width={19} />
                                            <Text className="text-[15px] font-semibold text-[#fff]">Save</Text>
                                        </Pressable>
                                    </View>
                                </KeyboardAwareScrollView>
                            </View>
                        </Animated.View>

                        {/* Date Picker - same as before */}
                        {showPicker.visible && (
                            <DateTimePicker
                                value={
                                    focusedInput === "dob"
                                        ? dob ?? new Date()
                                        : focusedInput === "startDate"
                                            ? startDate ?? new Date()
                                            : endDate ?? new Date()
                                }
                                mode="date"
                                maximumDate={focusedInput === "dob" ? new Date() : undefined}
                                display={Platform.OS === "ios" ? "spinner" : "default"}
                                onChange={handleDateChange}
                            />
                        )}
                    </View>
                </View>
            </View>
        </SafeAreaView>
        // </View>
    );
}