import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({

    areafundo: {
        flex: 1,
        backgroundColor: '#A5D6A7',
    },

    conteudo: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 30,
        paddingTop: 60,
    },

    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },

    inputNome: {
        width: '100%',
        height: 42,
        backgroundColor: '#A5D6A7',
        borderWidth: 2,
        borderColor: '#e74c3c',
        borderRadius: 4,
        paddingHorizontal: 10,
        fontSize: 16,
        marginBottom: 15,
    },

    labelFilme: {
        alignSelf: 'flex-start',
        fontSize: 14,
        color: '#333',
        marginBottom: 4,
    },

    pickerContainer: {
        width: '100%',
        borderWidth: 2,
        borderColor: '#f39c12',
        borderRadius: 4,
        backgroundColor: '#fff',
        marginBottom: 15,
        justifyContent: 'center',
    },

    picker: {
        width: '100%',
        height: 54,
    },

    medalha: {
        width: 90,
        height: 90,
        resizeMode: 'contain',
        marginVertical: 10,
    },

    labelNota: {
        alignSelf: 'flex-start',
        fontSize: 14,
        color: '#333',
        marginBottom: 2,
    },

    slider: {
        width: '100%',
        height: 40,
        marginBottom: 10,
    },

    inputComentario: {
        width: '100%',
        height: 80,
        backgroundColor: '#A5D6A7',
        borderWidth: 2,
        borderColor: '#e74c3c',
        borderRadius: 4,
        paddingHorizontal: 10,
        paddingTop: 8,
        fontSize: 16,
        marginBottom: 20,
        textAlignVertical: 'top',
    },

    botao: {
        backgroundColor: '#E64A19',
        paddingVertical: 8,
        paddingHorizontal: 30,
        borderRadius: 5,
        marginBottom: 20,
    },

    textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },

    resultado: {
        alignItems: 'center',
    },

    textoResultado: {
        fontSize: 14,
        color: '#333',
        lineHeight: 22,
    },

});

export { estilos };
