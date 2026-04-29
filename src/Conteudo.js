import React, { useState } from 'react';
import { View, Text, TextInput, TouchableHighlight, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import { estilos } from './styleSheet/estilos';

function getComentario(nota) {
    if (nota < 4)  return 'Péssimo';
    if (nota < 6)  return 'Ruim';
    if (nota < 7)  return 'Regular';
    if (nota < 8)  return 'Bom';
    if (nota < 10) return 'Muito Bom';
    return 'Excelente';
}

function Conteudo() {

    const [nome,       setNome]       = useState('');
    const [filme,      setFilme]      = useState('Matrix');
    const [nota,       setNota]       = useState(5);
    const [comentario, setComentario] = useState(getComentario(5));
    const [avaliacao,  setAvaliacao]  = useState(null);

    function handleSlider(valor) {
        setNota(valor);
        setComentario(getComentario(valor));
    }

    function avaliar() {
        setAvaliacao({ nome, filme, nota, comentario });
    }

    return (
        <View style={estilos.conteudo}>

            <Text style={estilos.titulo}>Avaliação de Filmes</Text>

            <TextInput
                style={estilos.inputNome}
                placeholder="Digite seu nome"
                value={nome}
                onChangeText={setNome}
            />

            <Text style={estilos.labelFilme}>Escolha o filme:</Text>
            <View style={estilos.pickerContainer}>
                <Picker
                    selectedValue={filme}
                    onValueChange={(value) => setFilme(value)}
                    style={estilos.picker}
                >
                    <Picker.Item label="Matrix"                  value="Matrix" />
                    <Picker.Item label="Vingadores"              value="Vingadores" />
                    <Picker.Item label="Batman"                  value="Batman" />
                    <Picker.Item label="Velozes e Furiosos"      value="Velozes e Furiosos" />
                    <Picker.Item label="MadMax"                  value="MadMax" />
                    <Picker.Item label="Exterminador do Futuro"  value="Exterminador do Futuro" />
                    <Picker.Item label="Indiana Jones"           value="Indiana Jones" />
                    <Picker.Item label="Homem Aranha"            value="Homem Aranha" />
                    <Picker.Item label="Até o Último Homem"      value="Até o Último Homem" />
                </Picker>
            </View>

            <Image source={require('../img/medalha.png')} style={estilos.medalha} />

            <Text style={estilos.labelNota}>Nota: {nota.toFixed(1)}</Text>
            <Slider
                style={estilos.slider}
                minimumValue={0}
                maximumValue={10}
                step={0.5}
                value={nota}
                onValueChange={handleSlider}
                minimumTrackTintColor="#27ae60"
                maximumTrackTintColor="#ccc"
                thumbTintColor="#27ae60"
            />

            <TextInput
                style={estilos.inputComentario}
                value={comentario}
                onChangeText={setComentario}
                multiline
            />

            <TouchableHighlight
                style={estilos.botao}
                underlayColor="#BF360C"
                onPress={avaliar}
            >
                <Text style={estilos.textoBotao}>Avaliar</Text>
            </TouchableHighlight>

            {avaliacao && (
                <View style={estilos.resultado}>
                    <Text style={estilos.textoResultado}>Nome: {avaliacao.nome}</Text>
                    <Text style={estilos.textoResultado}>Filme: {avaliacao.filme}</Text>
                    <Text style={estilos.textoResultado}>Nota: {avaliacao.nota.toFixed(1)}</Text>
                    <Text style={estilos.textoResultado}>Comentário: {avaliacao.comentario}</Text>
                </View>
            )}

        </View>
    );
}

export default Conteudo;
