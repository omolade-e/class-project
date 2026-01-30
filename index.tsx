import { ScrollView, Text, View } from "react-native";
// import { ScrollView } from "react-native-reanimated/lib/typescript/Animated";
import Calculator from "./Calculator";
import NewsAggregator from "./NewsAggregator";
import PersonalBudgetApp from "./PersonalBudgetApp";
import SimpleTextEditor from "./SimpleTextEditor";
import WeightConverter from "./WeightConverter";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingVertical: 20 }} style={{ width: '100%' }}>
        <NewsAggregator />

        <PersonalBudgetApp />

        <SimpleTextEditor />

        <WeightConverter />

        <Calculator />

        <Text>That will be all. Thank you, Dr. Omoruyi!</Text>
      </ScrollView>
    </View>
  );
}