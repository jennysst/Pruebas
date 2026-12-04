
import { StyleSheet, Text, Image, View, Pressable } from "react-native";

export default function TituloSeccion({ titulo, mostarAtras = true }) {
    return (
        <View style={styles.container}>
            {mostarAtras && (
                <Pressable style = {styles.botonAtras}>
                    <Image
                        source={require('../assets/img/flecha.png')}
                        style={styles.img}
                    ></Image>
                </Pressable>
            )}

            <Text style={styles.titulo}>{titulo}</Text>
        </View>

    )
}

//"#cad2c5","#84a98c","#52796f","#354f52","#2f3e46"
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        flexDirection: 'row',
        borderWidth: 1,
        borderRadius: 20,
        width: '90%',
        borderColor: '#354f52',
        marginTop: 10,
        padding: 3,
        alignItems: 'center',
        justifyContent: 'center'
    },
    titulo: {
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 28,
        color: '#354f52',

    },
    img: {
        position: 'absolute',
        left: 10,
        width: 25,
        height: 25,
        resizeMode: 'contain',
    },
    botonAtras: {
        position: 'absolute',
        left: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
})
