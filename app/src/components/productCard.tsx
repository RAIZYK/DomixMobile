import { StyleSheet, View, Pressable, Image, Text } from 'react-native';
import CartButton from "../assets/images/CartButtonImageBlack.svg";
import { useTheme } from "../theme/themeChange";
export type CardProps={
    name: string,
    price: number,
    salePErcent: number | null,
    isProduct: boolean,
    url: string
}

export default function ProducrCard(product: CardProps){
    const { colorScheme, accentColor, setColorScheme } = useTheme();
    return(<>
        <View style={[styles.MainitemContainer, {backgroundColor: colorScheme === "black" ? "#222" : "#fff"}]}>
            
            <View style={styles.imageContainer}>
                <Image style={styles.productImage} source={{uri: product.url}}resizeMode='cover'></Image>
                <View style={styles.NameContainer}>
                    <Text style={styles.NameText}>{product.name}</Text>
                </View>

                <View style={styles.IsProductContainer}>
                    {product.isProduct &&(
                        <Text style={[styles.IsProductText, {color: "#1d813eff"}]}>◉  есть в наличии</Text>
                    )}
                    {!product.isProduct &&(
                        <Text style={[styles.IsProductText, {color: "#b91616ff"}]}>◉  нет в наличии</Text>
                    )}
                </View>

                <View style={styles.costContainer}>
                    {product.salePErcent == null && (
                        <Text style={styles.costText}>{product.price}$</Text>
                    )}
                    {product.salePErcent != null  && (
                        <Text style={styles.costText}>
                            <Text style={{color: "rgba(137, 141, 146, 1)", fontSize: 20, textDecorationLine:"line-through"}}>{product.price}</Text>
                            {Math.round(product.price - (product.price * product.salePErcent / 100))}$
                        </Text>
                    )}
                </View>

                <View style={styles.cartImageContainer}>
                    <CartButton width={30} height={30}/>
                </View>

                {product.salePErcent != null && (
                    <View style={styles.salePercent}>
                        <Text style={styles.saleText}>-{product.salePErcent}%</Text>
                    </View>
                )}
            </View>
        </View>
    </>);
}

const styles = StyleSheet.create({
    MainitemContainer:{
        width: 200,
        height: 260,
        
        backgroundColor: "rgba(237, 237, 243, 1)",
        alignItems: "center",
        borderRadius: 20,
        zIndex: 4
    },
    imageContainer:{
        flex: 1,
        width: "100%",
        height: 160,
       
        position: "absolute",
        borderRadius: 20,
        
        alignContent: "center",
        alignItems: "center",
        justifyContent: "center"
    },
    productImage:{
        width: "100%",
        height: "100%",
        borderRadius: 20,
        
    },
    NameContainer:{
        position: "absolute",
        marginBottom: -180,
        alignContent: "center",
        alignItems: "center",
        justifyContent: "center"
    },
    NameText:{
        fontSize: 15
    },
    IsProductContainer:{
        position: "absolute",
        top: -83,
        left: 10,
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    IsProductText: {
        fontSize: 12,
    },
    costContainer:{
        width: 130,
        height: 35,
        left: 10,
        position: "absolute",
        top: -60,
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    costText:{
        fontSize: 30
    },
    cartImageContainer:{
        width: 60,
        height: 45,
        backgroundColor: "#27ac3dff",
        position: "absolute",
        right: 7,
        bottom: -80,
        alignContent: "center",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 15
    },
    salePercent:{
        position: "absolute",
        width: 60,
        height: 35,
        backgroundColor: "#f12",
        alignItems: "center",
        alignContent: "center",
        justifyContent: "center",
        top: -270,
        borderRadius: 20,
        left: 0
    },
    saleText:{
        color: "#fff",
        fontSize: 20
    }
})