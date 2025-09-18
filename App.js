import { StyleSheet, StatusBar, Text, View, TextInput, Button, FlatList } from 'react-native';
import { useState, useEffect } from 'react';
import GoalInput from './components/GoalInput';
import GoalItem from './components/GoalItem';

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState('');
  const [courseGoals, setCourseGoals] = useState([]);
  const [visible, setVisible] = useState(false);

  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }

 function addGoalHandler() {
  if (!enteredGoalText.trim()) {
    return; // stop if input is empty or only spaces
  }

  setCourseGoals((currentCourseGoals) => [
    ...currentCourseGoals,
    { text: enteredGoalText, id: Math.random().toString() },
  ]);

  setVisible(false);
  setEnteredGoalText(''); // clear input after adding
}


  function deleteGoal(id) {
    setCourseGoals((currentCourseGoals) => {
      return currentCourseGoals.filter((goal) => goal.id !== id);
    });
  }

  useEffect(() => {
    console.log(courseGoals, 'From Course Goals');
  }, [courseGoals]);

  return (
    <>
    <StatusBar style="light" />
    <View style={styles.container}>

      <Button title="Add New Goal" onPress={() => setVisible(true)} color="#5e0acc" />
      {visible && <GoalInput visible={visible} closeModal={() => setVisible(false)} enteredGoalText={enteredGoalText} goalInputHandler={goalInputHandler} addGoalHandler={addGoalHandler}/>}
      
      <View style={styles.goalsContainer}>
        <FlatList alwaysBounceVertical={false} keyExtractor={(item, index) => item.id} data={courseGoals} renderItem={(itemData) => (       
          <GoalItem text={itemData.item.text} deleteGoal={deleteGoal} id={itemData.item.id} />
        )} />
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    width: '100%',
    backgroundColor: '#1e085a'
  },
  goalsContainer: {
    flex: 5,
  },
 
});
