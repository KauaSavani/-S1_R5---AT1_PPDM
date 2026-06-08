import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';

import { useNavigation, useFocusEffect } from '@react-navigation/native';

import api from '../../api/api';

export default function ProdutoScreen() {

  const navigation = useNavigation();

  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    try {

      const response = await api.get('/produtos');
      console.log("testeklo");
      
      console.log(response.data);

      setProdutos(response.data.result);

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível carregar os produtos.'
      );
    }
  }

  function openEdit(item) {

    navigation.navigate(
      'ProdutoScreenEditar',
      {
        Id: item.Id,
        NomeProduto: item.NomeProduto,
        Valor: item.Valor,
        IdCategoria: item.IdCategoria,
        NomeCategoria: item.NomeCategoria
      }
    );
  }

  async function handleDelete(id) {

    Alert.alert(
      'Confirmação',
      'Deseja realmente excluir este produto?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {

            try {

              await api.delete(`/produtos/${id}`);

              Alert.alert(
                'Sucesso',
                'Produto excluído com sucesso!'
              );

              await loadData();

            } catch (error) {

              console.log(error);

              Alert.alert(
                'Erro',
                'Não foi possível excluir o produto.'
              );
            }
          }
        }
      ]
    );
  }

  return (
    <View style={styles.container}>

      <StatusBar style="auto" />

      <View style={styles.header}>

        <Text style={styles.titleScreen}>
          Gestão de Produtos
        </Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('ProdutoScreenIncluir')}
        >
          <Text style={styles.addButtonText}>+ Novo</Text>
        </TouchableOpacity>

      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.Id)}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <View style={styles.sideBar} />

            <View style={styles.cardInner}>

              <View style={styles.cardContent}>

                <Text style={styles.title}>
                  ID: {item.Id}
                </Text>

                <Text style={styles.title}>
                  Produto: {item.NomeProduto}
                </Text>

                <Text style={styles.title}>
                  Valor: R$ {item.Valor}
                </Text>

                <Text style={styles.title}>
                  Categoria: {item.NomeCategoria}
                </Text>

              </View>

              <View style={styles.actions}>

                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    { backgroundColor: '#E3F2FD' }
                  ]}
                  onPress={() => openEdit(item)}
                >
                  <Text style={styles.iconText}>
                    ✏️ Editar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    { backgroundColor: '#FFEBEE' }
                  ]}
                  onPress={() => handleDelete(item.Id)}
                >
                  <Text style={styles.iconText}>
                    🗑️ Excluir
                  </Text>
                </TouchableOpacity>

              </View>

            </View>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  sideBar: {
    width: 6,
    backgroundColor: '#FF9800',
  },

  cardInner: {
    flex: 1,
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  titleScreen: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

  card: {
    flexDirection: 'row',
    width: '95%',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 12,
    marginHorizontal: 10,
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3
    },

    elevation: 4,
  },

  cardContent: {
    marginBottom: 12,
  },

  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  iconButton: {
    flex: 1,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
  },

  iconText: {
    fontWeight: '600',
  }
});