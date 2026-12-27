import { View, Text, StyleSheet, TextInput, ScrollView } from "react-native";
import BottomChoosePanel from "../components/bottomChoosePanel";
import MagnifiyingButtonImageBlack from "../assets/images/magnifyingButtonImageBlack.svg";
import MagnifiyingButtonImageWhite from "../assets/images/magnifyingButtonImageWhite.svg";
import FilterButtonImageBlack from "../assets/images/FilterButtonImageBlack.svg";
import ProductCard from "../components/productCard";
import Logo from "../assets/images/domixLogo.svg";
import { useTheme } from "../theme/themeChange";
export default function catalogPage() {
  const { colorScheme, accentColor, setColorScheme } = useTheme();
  return (<>
    <View style={styles.catalogMainTextContainer}>
        <Text style={styles.catalogMainText}>Каталог</Text>
    </View>
    <View style={styles.MagnifiyingButtonImageContainer}>
        <MagnifiyingButtonImageWhite width={25} height={25}/>
    </View>
    <View style={styles.LogoStyle}>
        <Logo width={200} height={40}></Logo>
    </View>

    
    <View style={styles.mainContainerAccauntPage}>
        <View style={styles.SearchContainer}>
            <TextInput
                style={styles.SearchPanel}
                placeholder="Поиск..."
                placeholderTextColor="#aaa"
            />
        </View>
        
        <View style={[styles.mainStyleContainer, {backgroundColor: colorScheme === "black" ? "#000" : "#fff"}]}>
            <View style={styles.FilterButtonContainer}>
                <FilterButtonImageBlack width={40} height={40}/>
                <View style={styles.FilterTextContainer}>
                    <Text style={styles.FilterText}>Фильтры</Text>
                </View>
            </View>
            <View style={styles.SortTextContainer}><Text style={styles.SortText}>Сортування v</Text></View>
            <ScrollView style={styles.ProductMainContainer} contentContainerStyle={styles.ProductContentContainer}>
              <ProductCard
                name="Decorate Plant1"
                salePErcent={null}
                price={200}
                isProduct={false}
                url="https://s.alicdn.com/@sc04/kf/Haf28b9d08b5440fc8370cfbd3925aea6t.jpg_960x960q80.jpg"
              />
               <ProductCard
                name="Decorate Plant2"
                salePErcent={null}
                price={100}
                isProduct={true}
                url="https://bigfoto.name/photo/uploads/posts/2024-03/1710439449_bigfoto-name-evhk-p-tsvetochnii-gorshok-v-sovremennom-interere-12.jpg"
              />
               <ProductCard
                name="Decorate Plant3"
                salePErcent={20}
                price={100}
                isProduct={false}
                url="https://bigfoto.name/photo/uploads/posts/2024-03/thumbs/1710439390_bigfoto-name-f3jc-p-tsvetochnii-gorshok-v-sovremennom-interere-44.jpg"
              />
               <ProductCard
                name="Decorate Plant4"
                salePErcent={null}
                price={130}
                isProduct={true}
                url="https://bigfoto.name/photo/uploads/posts/2024-03/thumbs/1710439404_bigfoto-name-f6n4-p-tsvetochnii-gorshok-v-sovremennom-interere-58.jpg"
              />
               <ProductCard
                name="Decorate Plant5"
                salePErcent={null}
                price={99}
                isProduct={false}
                url="https://ticca.ru/wp-content/uploads/tsvetochnyie-gorshki-45.jpg"
              />
               <ProductCard
                name="Decorate Plant6"
                salePErcent={40}
                price={100}
                isProduct={true}
                url="https://bigfoto.name/photo/uploads/posts/2024-03/thumbs/1710439374_bigfoto-name-f7n8-p-tsvetochnii-gorshok-v-sovremennom-interere-62.jpg"
              />
              <ProductCard
                name="Decorate Plant6"
                salePErcent={40}
                price={100}
                isProduct={true}
                url="https://bigfoto.name/photo/uploads/posts/2024-03/thumbs/1710439374_bigfoto-name-f7n8-p-tsvetochnii-gorshok-v-sovremennom-interere-62.jpg"
              />
              <ProductCard
                name="Decorate Plant6"
                salePErcent={40}
                price={100}
                isProduct={true}
                url="https://bigfoto.name/photo/uploads/posts/2024-03/thumbs/1710439374_bigfoto-name-f7n8-p-tsvetochnii-gorshok-v-sovremennom-interere-62.jpg"
              />
                <ProductCard
                name="Decorate Plant1"
                salePErcent={null}
                price={200}
                isProduct={false}
                url="https://s.alicdn.com/@sc04/kf/Haf28b9d08b5440fc8370cfbd3925aea6t.jpg_960x960q80.jpg"
              />
              <ProductCard
                name="Decorate Plant1"
                salePErcent={null}
                price={200}
                isProduct={false}
                url="https://s.alicdn.com/@sc04/kf/Haf28b9d08b5440fc8370cfbd3925aea6t.jpg_960x960q80.jpg"
              />
            </ScrollView>
        </View>
        <BottomChoosePanel />
    </View>
  </>);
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
        alignContent: "center",
        alignItems: "center",
        justifyContent: "center",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        borderWidth: 2
    },
    catalogMainTextContainer:{
        width: "40%",
        height: 45,
        position: "absolute",
        marginTop: "12%",
        zIndex: 10,
        alignContent: "center",
        alignItems: "center",
        justifyContent: "center"
    },
    catalogMainText:{
        fontSize: 34
    },
    MagnifiyingButtonImageContainer:{
        position: "absolute",
        marginTop: "24.5%",
        left: 48,
        zIndex: 10,
    },
    SearchContainer: {
        position: "absolute",
        top: 100,
        width: "80%",
        height: 40,
        flexDirection: "row",
        alignItems: "center",
    },

    SearchPanel: {
        flex: 1,
        height: 40,
        backgroundColor: "#333",
        borderRadius: 20,
        paddingLeft: 45,
        color: "#fff",
    },
    MagnifiyingButtonImageWhite:{
        position: "absolute",
        width: 40,
        height: 40,
        marginBottom: "170%",
        left: 48
    },
    ProductMainContainer:{
        position: "absolute",
        width: "98%",
        bottom: 0,
        top: 75,
    },
    ProductContentContainer:{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        alignContent: "flex-start",
        gap: 10,

    },
    LogoStyle:{
        width: "40%",
        height: "10%",
        top: 50,
        right: 30,
        position: "absolute",
        zIndex: 20,
    },
    FilterButtonContainer:{
        width: "30%",
        height: 30,
        position: "absolute",
        top: 30,
        left: 20,
        alignContent: "center",
        justifyContent: "center"
    },
    FilterTextContainer:{
        left: 55,
        top: -7,
        position: "absolute",
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    FilterText:{
        fontSize: 30
    },
    SortTextContainer:{
        position: "absolute",
        width: 130,
        height: 30,
        right: 10,
        top: 30,
        alignContent: "center",
        alignItems: "center",
        justifyContent: "center"
    },
    SortText:{
        fontSize: 18
    }
}); 