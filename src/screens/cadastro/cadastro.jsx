import React, { useState } from "react";
import {View,Text,TextInput,TouchableOpacity,Image,KeyboardAvoidingView,Platform,ScrollView,Alert,} from "react-native";
import { styles } from "./cadastro.style.js";
import icons from "../../constants/icons.js";

function Cadastro({ navigation }) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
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

  function formatarTelefone(valor) {
    const somenteNumeros = valor.replace(/\D/g, "").slice(0, 11);

    if (somenteNumeros.length <= 2) {
      setTelefone(somenteNumeros);
    } else if (somenteNumeros.length <= 6) {
      setTelefone(
        `(${somenteNumeros.slice(0, 2)}) ${somenteNumeros.slice(2)}`
      );
    } else if (somenteNumeros.length <= 10) {
      setTelefone(
        `(${somenteNumeros.slice(0, 2)}) ${somenteNumeros.slice(
          2,
          6
        )}-${somenteNumeros.slice(6)}`
      );
    } else {
      setTelefone(
        `(${somenteNumeros.slice(0, 2)}) ${somenteNumeros.slice(
          2,
          7
        )}-${somenteNumeros.slice(7)}`
      );
    }
  }

  function handleCadastro() {
    setErro("");

    if (!nome.trim() || !cpf.trim() || !email.trim() || !senha.trim()) {
      setErro("Preencha nome, CPF, e-mail e senha.");
      return;
    }

    if (cpf.length < 14) {
      setErro("CPF inválido.");
      return;
    }

    if (!email.includes("@")) {
      setErro("E-mail inválido.");
      return;
    }

    if (senha.length < 4) {
      setErro("A senha deve ter pelo menos 4 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não conferem.");
      return;
    }

   
    console.log("Dados cadastro:", {
      nome,
      cpf,
      email,
      telefone,
      senha,
    });

    Alert.alert(
      "Cadastro realizado",
      "Sua conta foi criada com sucesso.",
      [
        {
          text: "OK",
          onPress: () => navigation.replace("login"),
        },
      ]
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      
      <View style={styles.containerCapa}>
        <Image source={icons.capa1} style={styles.foto} resizeMode="contain" />

        <TouchableOpacity
          style={styles.containerBack}
          onPress={() => navigation.goBack()}
        >
          <Image source={icons.back2} style={styles.back} />
        </TouchableOpacity>

        <View style={styles.tituloContainer}>
          <Text style={styles.titulo}>Criar conta</Text>
          <Text style={styles.subtitulo}>Preencha seus dados</Text>
        </View>
      </View>

      
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Nome completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Seu nome"
          placeholderTextColor="#aaa"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>CPF</Text>
        <TextInput
          style={styles.input}
          placeholder="000.000.000-00"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
          value={cpf}
          onChangeText={formatarCpf}
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="seuemail@exemplo.com"
          placeholderTextColor="#aaa"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          placeholder="(00) 00000-0000"
          placeholderTextColor="#aaa"
          keyboardType="phone-pad"
          value={telefone}
          onChangeText={formatarTelefone}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Crie uma senha"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <Text style={styles.label}>Confirmar senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Repita a senha"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
        />

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <TouchableOpacity
          style={styles.botaoCadastrar}
          onPress={handleCadastro}
          activeOpacity={0.8}
        >
          <Text style={styles.botaoCadastrarTexto}>Cadastrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoJaTenho}
          onPress={() => navigation.replace("login")}
        >
          <Text style={styles.botaoJaTenhoTexto}>
            Já tenho conta, voltar para login
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default Cadastro;
