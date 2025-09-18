import { StyleSheet, View, Text, Pressable } from "react-native"

export default function GoalItem ({text, deleteGoal, id}) {
    return (
        <View style={styles.goalItem}>
            <Pressable 
                onPress={() => deleteGoal(id)} 
                android_ripple={{color: '#210644'}}
                style={({pressed}) => pressed && styles.pressed}
            >
                <Text style={styles.goalText}>{text}</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    goalItem: {
    margin: 8,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 5,
    backgroundColor: '#5e0acc',
  },
  pressed: {
    opacity: 0.5,
  },
  goalText: {
    color: '#ffffff',
    padding: 8,
  },
})