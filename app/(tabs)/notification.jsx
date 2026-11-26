import { StyleSheet, Text, View } from "react-native";

const Notification = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Notification</Text>
    </View>
  );
};

export default Notification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#020617",
  },
  text: {
    color: "#fff",
    fontSize: 18,
  },
});
