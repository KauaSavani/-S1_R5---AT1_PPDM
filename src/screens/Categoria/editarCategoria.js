import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

import api from '../../api/api';

export default function CategoriaScreenEditar() {

  const route = useRoute();
  const navigation = useNavigation();

  const [nomeCategoria, setNomeCategoria] = useState(null);
  const [idCategoria, setIdCategoria] = useState(null);

  useEffect(() => {
    if (route.params) {
      setIdCategoria(route.params.Id);
      setNomeCategoria(route.params.NomeCategoria);
    }
  }, [route.params]);

  async function salvar() {

    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente o nome da categoria');
      return;
    }

    if (!idCategoria || idCategoria <= 0) {
      Alert.alert('Atenção', 'Verifique o ID da categoria');
      return;
    }

    try {
       
      console.log('ID Categoria:', idCategoria);
      console.log('Nome Categoria:', nomeCategoria);

      await api.put(`/categorias?id=${idCategoria}`, {
        nome: nomeCategoria,
        descricao: 'apenas teste'
      }),

      Alert.alert(
        'Sucesso',
        'Categoria alterada com sucesso!'
      );

      navigation.goBack();

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível alterar a categoria.'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Categoria</Text>

      <StatusBar style="auto" />

      <TextInput
        value={idCategoria ? String(idCategoria) : ''}
        onChangeText={(text) => setIdCategoria(Number(text))}
        style={styles.input}
      />

      <TextInput
        placeholder="Digite o nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      <View style={styles.actions}>

        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Text>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={salvar}
        >
          <Text style={{ color: "#fff" }}>Salvar</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  titulo: {
    marginTop: 25,
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: '95%'
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 8,
  },
  cancelButton: {
    backgroundColor: "#eee",
  },
  saveButton: {
    backgroundColor: "#4CAF50",
  },
});