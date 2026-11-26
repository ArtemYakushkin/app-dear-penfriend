import { Tabs } from "expo-router";
import CustomTabs from "../../components/CustomTabs";
import { useTheme } from "../../context/ThemeContext";

export default function TabLayout() {
  const { isDark, colors } = useTheme();

  return (
    <Tabs
      key={isDark ? "dark-tabs" : "light-tabs"}
      tabBar={(props) => (
        <CustomTabs {...props} isDark={isDark} colors={colors} />
      )}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bgTabBar,
        },
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="about" />
      <Tabs.Screen name="notification" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
