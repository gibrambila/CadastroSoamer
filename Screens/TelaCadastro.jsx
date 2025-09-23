import React, { useState } from 'react';
import {View, Image, TextInput, TouchableOpacity, Text, StyleSheet, ImageBackground,} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function TelaCadastro() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [cargo, setCargo] = useState('');
    const [senha, setSenha] = useState('');


    function cadastrar() {
        fetch("http://10.92.3.168:5000/cadastro", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                cargo: cargo,
                senha: senha
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log("Resposta da API:", data);
                alert("Cadastro realizado com sucesso!");
            })
            .catch(error => {
                console.error("Erro no cadastro:", error);
                alert("Erro ao cadastrar. Sua senha deve ter pelomenos 8 digitos e 1 caractere especial.");
            });
    }

    return (
        <ImageBackground source={require("../assets/CarroPreto.png")} style={styles.container}>
            <View style={styles.bg}>
                <Text style={styles.titulo}>Cadastre-se</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nome"
                    placeholderTextColor="#888"
                    value={nome}
                    onChangeText={setNome}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#888"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Picker
                    selectedValue={cargo}
                    onValueChange={(itemValue) => setCargo(itemValue)}
                    style={styles.input}
                >
                    <Picker.Item label="Selecione um cargo" value="" />
                    <Picker.Item label="Cliente" value="Cliente" />
                    <Picker.Item label="Vendedor" value="Vendedor" />
                </Picker>

                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    placeholderTextColor="#888"
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry={true}
                />

                <Text style={styles.politica}>
                    Ao continuar você concorda com nossos Termos de Política e Privacidade
                </Text>

                {/* 👉 Aqui você chama a função no botão */}
                <TouchableOpacity style={styles.btn} onPress={cadastrar}>
                    <Text style={styles.btnTexto}>Cadastrar</Text>
                </TouchableOpacity>
            </View>

            <Image source={require ("../assets/LogoAutoPrime.png")} style={styles.image} />
        </ImageBackground>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: 'black', // fundo preto
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    image: {
        width: 200,
        height: 120,
        marginBottom: 32,
    },
    input: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        color: '#666666',
        borderRadius: 30,
        padding: 15,
        marginVertical: 8,
        fontSize: 16,
    },
    btn: {
        width: '70%',
        backgroundColor: '#008CFF',
        padding: 16,
        borderRadius: 30,
        alignItems: 'center',
        marginTop: 16,
    },
    btnTexto: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },

    bg: {
        width: '90%',
        backgroundColor: '#EAEAEA',
        borderRadius: 24,
        paddingVertical: 30,
        paddingHorizontal: 20,
        alignItems: 'center',

    },
    politica: {
        textAlign: 'center',
        color: 'black',
        marginVertical: 10,
    },
    titulo: {
        fontSize: 20,
    }


});




