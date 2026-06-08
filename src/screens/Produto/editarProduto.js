import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert} from 'react-native';

import api from '../../api/api';

export default function EditarProduto() {

  const navigation = useNavigation();
  const route = useRoute();

  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [valor, setValor] = useState('');

  useEffect(() => {

    if (route.params) {

      setId(route.params.Id || route.params.id);
      setNome(route.params.Nome || route.params.nome);
      setValor(
        String(route.params.Valor || route.params.valor)
      );

    }

  }, []);

  async function salvar() {

    if (!nome.trim()) {
      Alert.alert('Atenção', 'Informe o nome do produto');
      return;
    }

    if (!valor.trim()) {
      Alert.alert('Atenção', 'Informe o valor do produto');
      return;
    }

    try {

      await api.put(`/produtos?id=${id}`, {
        nome,
        valor: parseFloat(valor)
      });

      Alert.alert(
        'Sucesso',
        'Produto atualizado com sucesso'
      );

      navigation.goBack();

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível atualizar o produto'
      );

    }

  }

  return (
    <View style={styles.container}>

      <StatusBar style="auto" />

      <Text style={styles.titulo}>
        Editar Produto
      </Text>

      <TextInput
        style={styles.input}
        value={String(id)}
        editable={false}
      />

      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Nome do produto"
      />

      <TextInput
        style={styles.input}
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
        placeholder="Valor"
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
          <Text style={{ color: '#fff' }}>
            Salvar
          </Text>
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
    paddingTop: 20
  },

  titulo: {
    marginTop: 25,
    marginBottom: 25,
    fontSize: 20,
    fontWeight: 'bold'
  },

  input: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 16
  },

  actions: {
    flexDirection: 'row',
    marginTop: 10
  },

  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginHorizontal: 5
  },

  cancelButton: {
    backgroundColor: '#ddd'
  },

  saveButton: {
    backgroundColor: '#4CAF50'
  }
});