import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { styles } from './styles';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface ProductFormData {
  name: string;
  price: string;
}

const STORAGE_KEY = '@products';

export default function ProductForm() {
  const navigation = useNavigation<NavigationProp>();
  const { control, handleSubmit, formState: { errors }, reset } = useForm<ProductFormData>();

  const onSubmit = async (data: ProductFormData) => {
    try {
      const existingProducts = await AsyncStorage.getItem(STORAGE_KEY);
      const products = existingProducts ? JSON.parse(existingProducts) : [];

      const newProduct = {
        id: Date.now().toString(),
        name: data.name,
        price: data.price,
      };

      products.push(newProduct);

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(products));

      reset();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Produto</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Nome do Produto</Text>
        <Controller
          control={control}
          name="name"
          rules={{ required: 'Nome é obrigatório' }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              placeholder="Digite o nome do produto"
            />
          )}
        />
        {errors.name && <Text style={styles.error}>{errors.name.message}</Text>}

        <Text style={styles.label}>Preço</Text>
        <Controller
          control={control}
          name="price"
          rules={{ required: 'Preço é obrigatório' }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              placeholder="Digite o preço"
              keyboardType="numeric"
            />
          )}
        />
        {errors.price && <Text style={styles.error}>{errors.price.message}</Text>}

        <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
          <Text style={styles.buttonText}>Salvar Produto</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={() => navigation.navigate('ProductList')}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>Ver Lista de Produtos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

