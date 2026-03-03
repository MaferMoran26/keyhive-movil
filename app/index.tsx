import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      
      <ImageBackground 
        source={require('../assets/images/casi.jpeg')} // Imagen de los lockers
        style={StyleSheet.absoluteFillObject}
      />

      
      <View style={styles.overlay}>
        <Image 
          source={require('../assets/images/utim_venado.png')} 
          style={styles.venadoFondo}
          resizeMode="contain"
        />

        {/* CONTENIDO PRINCIPAL */}
        <View style={styles.content}>
          <Text style={styles.welcomeText}>Bienvenido a</Text>
          
          {/* Logo de la abeja (PNG Transparente) */}
          <Image 
            source={require('../assets/images/Abeja_keyhive.png')}
            style={styles.logo} 
            resizeMode="contain"
          />

          {/* Botones en horizontal */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.buttonLogin}>
              <Text style={styles.buttonTextLogin}>Iniciar Sesión</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonRegister}>
              <Text style={styles.buttonTextRegister}>Regístrate</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(23, 56, 18, 0.7)', // Tinte verde oscuro para unir ambos fondos
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  venadoFondo: {
    position: 'absolute',
    width: '180%',
    height: '150%',
    opacity: 0.5, // Hace que el venado se vea sutil sobre los lockers
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1, // Asegura que el logo y botones estén arriba del venado
  },
  welcomeText: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 5,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: {width: -1, height: 1},
    textShadowRadius: 10
  },
  logo: { 
    width: 280, 
    height: 280, 
    marginBottom: 40 
  },
  buttonContainer: { 
    flexDirection: 'row', 
    gap: 15, 
  },
  buttonLogin: { 
    backgroundColor: '#8B7500', 
    paddingVertical: 12,
    paddingHorizontal: 20, 
    borderRadius: 25, 
    minWidth: 150,
    alignItems: 'center'
  },
  buttonRegister: { 
    backgroundColor: '#FFFFFF', 
    paddingVertical: 12,
    paddingHorizontal: 20, 
    borderRadius: 25, 
    minWidth: 150,
    alignItems: 'center'
  },
  buttonTextLogin: { color: 'white', fontWeight: 'bold' },
  buttonTextRegister: { color: 'black', fontWeight: 'bold' },
});