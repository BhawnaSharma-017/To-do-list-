import TodoList from './Component/TodoList/TodoList'
import Timer from './Component/Timer/Timer'
import Toggle from './Component/Toggle/Toggle'
import FormValidation from './Component/FormValidation/FormValidation'

const App = () => {
  return (
    <div className='app'>
      {/* <Todo /> */}
      <TodoList />
      <Timer />
      <Toggle />
      <FormValidation />
    </div>
  )
}

export default App
