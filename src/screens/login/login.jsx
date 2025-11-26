import React, { useState } from "react";
import { View, ScrollView,TextInput,Image,TouchableOpacity,KeyboardAvoidingView,Text,Platform, } from "react-native";
import { styles } from "./login.style.js";
import icons from "../../constants/icons.js";
import { usuarioMock } from "../../constants/dados";

function Login({ navigation }) {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");

  function formatarCpf(valor) {
    const somenteNumeros = valor.replace(/\D/g, "").slice(0, 11);

    let formatado = somenteNumeros;
    if (somenteNumeros.length > 3 && somenteNumeros.length <= 6) {
      formatado = somenteNumeros.replace(/(\d{3})(\d+)/, "$1.$2");
    } else if (somenteNumeros.length > 6 && somenteNumeros.length <= 9) {
      formatado = somenteNumeros.replace(/(\d{3})(\d{3})(\d+)/, "$1.$2.$3");
    } else if (somenteNumeros.length > 9) {
      formatado = somenteNumeros.replace(
        /(\d{3})(\d{3})(\d{3})(\d{1,2})/,
        "$1.$2.$3-$4"
      );
    }

    setCpf(formatado);
  }

function handleLogin() {
  setErro("");

  const cpfValido = cpf === usuarioMock.cpf;
  const senhaValida = senha === usuarioMock.senha;

  if (!cpfValido || !senhaValida) {
    setErro("CPF ou senha inválidos.");
    return;
  }

  console.log("Usuário logado:", usuarioMock);
  navigation.replace("menu");
}

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.containerCapa}>
        <Image source={icons.capa1} style={styles.foto} resizeMode="contain" />
        <Text style={styles.titulo}>Restaurante</Text>
        <Text style={styles.subtitulo}>Acesse com seu CPF</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>CPF</Text>
        <TextInput
          style={styles.input}
          placeholder="000.000.000-00"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
          value={cpf}
          onChangeText={formatarCpf}
        />

        <Text style={styles.label}>Senha</Text>
        <View style={styles.inputSenhaContainer}>
          <TextInput
            style={[styles.input, styles.inputSenha]}
            placeholder="Sua senha"
            placeholderTextColor="#aaa"
            secureTextEntry={!mostrarSenha}
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity
            style={styles.botaoMostrarSenha}
            onPress={() => setMostrarSenha((prev) => !prev)}
          >
            <Text style={styles.botaoMostrarSenhaTexto}>
              {mostrarSenha ? "Ocultar" : "Mostrar"}
            </Text>
          </TouchableOpacity>
        </View>

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <TouchableOpacity
          style={styles.botaoEntrar}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.botaoEntrarTexto}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoEsqueci}
          onPress={() => {
            console.log("Esqueci minha senha");
          }}
        >
          <Text style={styles.botaoEsqueciTexto}>Esqueci minha senha</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
  style={styles.botaoEsqueci}
  onPress={() => {
    console.log("Esqueci minha senha");
  }}
>
</TouchableOpacity>

<TouchableOpacity
  style={styles.botaoCriarConta}
  onPress={() => navigation.navigate("cadastro")}
>
  <Text style={styles.botaoCriarContaTexto}>Não tenho conta, criar uma</Text>
</TouchableOpacity>
    </KeyboardAvoidingView>
    
  );
}

export default Login;
