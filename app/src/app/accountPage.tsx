import { View, Text, StyleSheet, Pressable } from "react-native";
import BottomChoosePanel from "../components/bottomChoosePanel";
import Logo from "../assets/images/domixLogo.svg"
import EmotyAvatar from "../assets/images/UserEmptyIcon.svg";
import { useState } from "react";
import { useTheme } from "../theme/themeChange";

export default function AccountPage() {
  const [mainThemeChange, setMainThemeChange] = useState(true);
  const { colorScheme, accentColor, setColorScheme } = useTheme();
  return (
    <View style={styles.mainContainerAccauntPage}>
      <View style={styles.mainStyleContainer}>

        <View style={styles.accountText}>
          <Text style={{fontSize: 40}}>Аккаунт</Text>
        </View>

        <View style={styles.logoContainer}>
          <Logo width={180} height={70}/>
        </View>

        <View style={styles.logoContainer}/>
        <View style={styles.userAvatarContainer}>
          <EmotyAvatar width={180} height={180}></EmotyAvatar>
        </View>

        <View style={[styles.NameParamContainer, {top: 230}]}>
          <Text style={styles.paramText}>Name:</Text>
        </View>
        <View style={[styles.ParamContainer, {top: 230}]}>
          <Text style={styles.paramText}>Random Randomenko</Text>
        </View>

        <View style={[styles.NameParamContainer, {top: 280}]}>
          <Text style={styles.paramText}>Email:</Text>
        </View>
        <View style={[styles.ParamContainer, {top: 280}]}>
          <Text style={styles.paramText}>randomenko@gmail.com</Text>
        </View>

        <View style={[styles.NameParamContainer, {top: 330}]}>
          <Text style={styles.paramText}>RegDate:</Text>
        </View>
        <View style={[styles.ParamContainer, {top: 330}]}>
          <Text style={styles.paramText}>17.14    27/12/2026</Text>
        </View>
        {colorScheme == "black" && (
          <View style={[styles.ChangeMainThemeContainer, {backgroundColor: "#fff"}]}>
            <Pressable onPress={()=> setColorScheme("white")} style={[styles.ChangeThemeSwitchButton, {left: -1}]}/>
          </View>
        )}
        {colorScheme == "white" && (
          <View style={[styles.ChangeMainThemeContainer, {backgroundColor: "#000"}]}>
            <Pressable onPress={()=> setColorScheme("black")} style={[styles.ChangeThemeSwitchButton, {right: -1}]}/>
          </View>
        )}
        
        

      </View>
      <BottomChoosePanel />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainerAccauntPage: {
    justifyContent: "center", 
    alignItems: "center",
    alignContent: "center",
    width: "100%",
    height: "100%",
      backgroundColor: "rgba(29, 128, 58, 1)",
  },
  mainStyleContainer:{
    height: "80%",
    width: "102%",
    backgroundColor: "#fff",
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderWidth: 2
  },
  accountText:{
    position: "absolute",
    left: 20,
    top: -65
  },
  logoContainer:{
    position: "absolute",
    right: 20,
    top: -75
  },
  userAvatarContainer:{
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    alignContent: "center",
    width: 170,
    height: 170,
    borderRadius: 170,
    borderEndWidth: 1,
    backgroundColor: "#569e39ff",
    zIndex: 10,
    top: 30,
    borderWidth: 1
  },
  ParamContainer:{
    width: 260,
    height: 40,
    position: "absolute",
    borderWidth: 2,
    top: 220,
    right: 10,
    backgroundColor: "#42af54ff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    alignContent: "center",
  },
  NameParamContainer:{
    width: 140,
    height: 40,
    position: "absolute",
    borderWidth: 2,
    top: 220,
    left: 10,
    backgroundColor: "#42af54ff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    alignContent: "center",
  },
  paramText:{
    fontSize: 20
  },
  ChangeMainThemeContainer:{
    width: 90,
    height: 40,
    left: 10,
    borderRadius: 30,
    top: 390,
    position: "absolute",
    borderWidth: 1,
    justifyContent: "center"
  },
  ChangeThemeSwitchButton:{
    width: 41,
    height: 41,
    borderRadius: 40,
    position: "absolute",
    backgroundColor: "#777"
  }
});