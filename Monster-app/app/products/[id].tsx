import { products } from '@/data/product';
import { router, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProductDetail() {
  const { id } = useLocalSearchParams();

  const product = products.find(
    (product) => product.id === id
  );

  if (!product) {
    return (
      <View>
        <Text>Produto não encontrado.</Text>
      </View>
    );
  }

  return (
    <View style={styles.alinhar}>

      <View style={styles.header}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>←</Text>
      </Pressable>

      <Text style={styles.title}>{product.name}</Text>
      </View>

      <Image
          source={{ uri: product.image }} 
          style={styles.image}
          resizeMode="contain"
      />

      <TouchableOpacity style={styles.buyButton}>
        <Text style={styles.buyButtonText}>R$ 9,90</Text>
      </TouchableOpacity>

      <Text style={styles.description}>{product.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  alinhar: {
    flex: 1,
    backgroundColor: '#111111',
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40
  },
  header: {
    width: '100%',
    maxWidth: 400,
    height: 80, 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 20,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    zIndex: 10,
    padding: 10
  },
  backButtonText: {
    color: '#00ff00',
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    width: '100%',
    paddingHorizontal: 40
  },
  image: {
    width: '100%',
    height: 320,
    marginBottom: 25
  },
  buyButton: {
    backgroundColor: '#00ff00',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 6,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    marginBottom: 25,
  },
  buyButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },  
  description: {
    color: '#bbbbbb',           
    fontSize: 15,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    lineHeight: 24,             
    textAlign: 'justify',
    width: '100%',
    maxWidth: 420,
    paddingHorizontal: 4,
  }
});