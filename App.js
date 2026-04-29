import React from 'react';
import { View } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Conteudo from './src/Conteudo';

export default function App() {
    return (
        <View style={estilos.areafundo}>
            <Conteudo />
        </View>
    );
}
