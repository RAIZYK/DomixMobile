import { View, Text, StyleSheet } from "react-native";
import BottomChoosePanel from "../components/bottomChoosePanel";
import Logo from "../assets/images/domixLogo.svg"

export default function StorePage() {
  return (
    <View style={styles.mainContainerAccauntPage}>
      <View style={styles.mainStyleContainer}>

        <View style={styles.accountText}>
          <Text style={{fontSize: 40}}>Магазин</Text>
        </View>

        <View style={styles.logoContainer}>
          <Logo width={180} height={70}/>
        </View>

        <View style={styles.logoContainer}/>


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
    height: "70%",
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
});