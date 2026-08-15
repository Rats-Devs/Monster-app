import { products } from '@/data/product';
import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Produtos() {
return (
    <ScrollView style={styles.alinhar}>
      
      <Text style={styles.mainTitle}>Monster Energy Ultra</Text>
      
      <View style={styles.grid}>
        {products.map((product) => (
          <Pressable
            key={product.id}
            style={styles.card}
            onPress={() => router.push(`./products/${product.id}`)}
          >
            {product.image && (
              <Image 
                source={{ uri: product.image }}
                style={styles.cardImage} 
                resizeMode="contain"
              />
            )}

            <Text style={styles.cardText}>{product.name}</Text>
          </Pressable>
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  alinhar: { 
    flex: 1, 
    backgroundColor: '#111111',
    padding: 15
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#ffffff',
    textTransform: 'uppercase',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    textAlign: 'center',
    marginVertical: 20,
    letterSpacing: 1
  },
  grid: { 
    flexDirection: 'row',     //horizontal
    flexWrap: 'wrap',         //quebra da linha se não couber
    justifyContent: 'space-between',
    paddingHorizontal: 5
  },
  card: { 
    backgroundColor: '#161616',
    width: '48%',
    borderRadius: 12, 
    padding: 15, 
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#222222'
  },
  cardImage: { 
    width: '100%', 
    height: 140,
    marginBottom: 10
  },
  cardText: { 
    color: '#ffffff', 
    fontWeight: '900', 
    fontSize: 12,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    textAlign: 'center',
    textTransform: 'uppercase',
    marginTop: 5,
    letterSpacing: 0.5
  }
});