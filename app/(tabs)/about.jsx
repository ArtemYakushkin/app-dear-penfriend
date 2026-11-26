import { StyleSheet, Text } from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";

const About = () => {
  return (
    <ScreenWrapper>
      <Text style={styles.text}>About</Text>
    </ScreenWrapper>
  );
};

export default About;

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
