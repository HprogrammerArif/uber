import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  return (
    <SafeAreaView className="flex-1">
      <View className="flex-1 items-center justify-center">
        <Text className="text-slate-500 text-lg font-bold">
          NativeWind Works!
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;
