import {View, TextInput, Button, StyleSheet, Modal, Image} from 'react-native'

export default function GoalInput ({visible, closeModal, goalInputHandler, addGoalHandler, enteredGoalText}) {
    return (
        <Modal visible={visible} animationType="slide">
            <View style={styles.inputContainer}>
                <Image style={styles.image} source={require('../assets/images/goals.png')}/>
                <TextInput
                placeholder="Your Course goals"
                style={styles.textInput}
                onChangeText={goalInputHandler}
                value={enteredGoalText}
                />
                <View style={styles.buttonContainer}>
                    <View style={styles.button}>
                        <Button style={styles.button} title="Add Goal" onPress={addGoalHandler} color={"#5e0acc"}/>
                    </View>
                    <View style={styles.button}>
                        <Button style={styles.button} title="Cancel" onPress={closeModal} color={"#f31282"}/>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    inputContainer: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#311b6b',
  },
  image: {
    width: '20%',
    height: '20%',
    margin: 20
  },
  textInput: {
    width: '100%',
    borderWidth: 1,
    color: '#120438',
    borderColor: '#e4d0ff',
    backgroundColor: '#e4d0ff',
    borderRadius: 6,
    padding: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  button: {
    width: '40%',
    marginHorizontal: 8,
    marginTop: 16,
    borderRadius: 10,
  }
})