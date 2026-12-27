import { StyleSheet, View, Pressable, Image, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from "../theme/themeChange";

//------------------------{ SVGs }------------------------------//
import MenuButtonImageBlack    from "../assets/images/menuButtonImageBlack.svg";
import MenuButtonImageWhite    from "../assets/images/menuButtonImageWhite.svg";
import StoreButtonImageBlack   from "../assets/images/StoreButtonImageBlack.svg";
import StoreButtonImageWhite   from "../assets/images/StoreButtonImageWhite.svg";
import CartButtonImageWhite    from "../assets/images/CartButtonImageWhite.svg";
import CartButtonImageBlack    from "../assets/images/CartButtonImageBlack.svg";
import ProfileButtonImageWhite from "../assets/images/ProfileButtonImageWhite.svg";
import ProfileButtonImageBlack from "../assets/images/ProfileButtonImageBlack.svg";


export default function BottomChoosePanel() {
  const { colorScheme, accentColor, setColorScheme } = useTheme();
  const router = useRouter();
  return (
    <View style={[styles.mainContainerBottomChoosePanel, {backgroundColor: colorScheme === "black" ? "#000" : "#fff"}]}>
      <View style={styles.chooseButtonsContainer}>
        
  
        <Pressable onPress={()=>router.push("/catalogPage")} style={styles.ButtonsStyle}>
          {colorScheme === "black" ?
            (<MenuButtonImageWhite width="100%" height="100%" />) 
            :
            (<MenuButtonImageBlack width="100%" height="100%" />)
          }
          <View style={styles.ButtonsTextContainer}>
            <Text style={{color: colorScheme === "black" ? "#fff" : "#000"}}>Каталог</Text>
          </View>
        </Pressable>


        <Pressable onPress={()=>router.push("/storePage")} style={styles.ButtonsStyle}>
          {colorScheme === "black" ?
            (<StoreButtonImageWhite width="100%" height="100%" />) 
            :
            (<StoreButtonImageBlack width="100%" height="100%" />)
          }
          <View style={styles.ButtonsTextContainer}>
            <Text style={{color: colorScheme === "black" ? "#fff" : "#000"}}>Магазин</Text>
          </View>
        </Pressable>


        <Pressable onPress={()=>router.push("/cartPage")} style={styles.ButtonsStyle}>
          {colorScheme === "black" ?
            (<CartButtonImageWhite width="90%" height="90%" />) 
            :
            (<CartButtonImageBlack width="90%" height="90%" />)
          }
          <View style={styles.ButtonsTextContainer}>
            <Text style={{color: colorScheme === "black" ? "#fff" : "#000"}}>Корзина</Text>
          </View>
        </Pressable>


        <Pressable onPress={()=>router.push("/accountPage")} style={styles.ButtonsStyle}>
           {colorScheme === "black" ?
            (<ProfileButtonImageWhite width="90%" height="90%" />) 
            :
            (<ProfileButtonImageBlack width="90%" height="90%" />)
          }
          <View style={styles.ButtonsTextContainer}>
            <Text style={{color: colorScheme === "black" ? "#fff" : "#000"}}>Аккаунт</Text>
          </View>
        </Pressable>


      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainerBottomChoosePanel:{
    width: "100%",
    height: 150,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    display: "flex",
    borderColor: "#444",
    alignItems: "center",
    zIndex: 20
  },
  chooseButtonsContainer:{
    width: "90%",
    height: 70,
    top: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
  },
  ButtonsStyle:{
    width: 40,
    height: 40,
    marginLeft: "8%",
    marginRight: "8%",
    alignItems: "center",
    justifyContent: "center",
  
  },
  ButtonsTextContainer:{
    position: "absolute",
    top: 45,
    width: 60,
    height: 20,
    zIndex: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  ButtonsText:{
    fontSize: 13
  }
}); 