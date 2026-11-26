import { ActivityIndicator, View } from "react-native";
import { colors } from "../constants/theme";

const Loader = ({ size = "large", color = colors.accent }) => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

export default Loader;
