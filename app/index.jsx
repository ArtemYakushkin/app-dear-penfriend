import Button from "../components/Button";
import Loader from "../components/Loader";
import ScreenWrapper from "../components/ScreenWrapper";
import Typo from "../components/Typo";
import { useTheme } from "../context/ThemeContext";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, View } from "react-native";

const Welcome = () => {
  const { isDark, toggleTheme, colors } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const lightImg = require("../assets/images/welcome/Main_image_light.png");
  const darkImg = require("../assets/images/welcome/Main_image_dark.png");

  const handleStart = () => {
    router.replace("/(tabs)");
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <ScreenWrapper>
      <Image
        source={isDark ? darkImg : lightImg}
        style={{ width: "100%", marginTop: 20 }}
      />

      <View style={{ marginBottom: 20 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typo size={65} weight="Bold" color={colors.accentChange}>
            Chat,
          </Typo>
          <View
            style={{
              borderWidth: 4,
              borderColor: colors.yellow,
              borderRadius: 100,
              paddingHorizontal: 6,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Typo size={65} weight="Bold" color={colors.yellow}>
              learn,
            </Typo>
          </View>
        </View>
        <View style={{ alignItems: "center", justifyContent: "center" }}>
          <Typo size={65} weight="Bold" color={colors.accentChange}>
            make friends
          </Typo>
        </View>
      </View>

      <Typo
        size={21}
        weight="Bold"
        color={colors.blackChange}
        style={{ textAlign: "center", paddingHorizontal: 20, marginBottom: 40 }}
      >
        Read interesting posts, write your stories, and comment.
      </Typo>

      <View style={{ paddingHorizontal: 20 }}>
        <Button onPress={handleStart}>
          <Typo size={25} weight="SemiBold" color={colors.white}>
            Get started
          </Typo>
        </Button>
      </View>
    </ScreenWrapper>
  );
};

export default Welcome;
