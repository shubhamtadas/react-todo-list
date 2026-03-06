import styles from "./TodoList.module.css";
import TodoListItem from "../TodoListItem/TodoListItem";

export function TodoList({ todos, onUpdate, onDelete }) {
  return (
    <section>
      <h3>To-Do's</h3>
      {!todos.length && "Hey, you don't have tasks in the list !!"}
      <ul className={styles.TodoList}>
        {todos.map((todo) => (
          <TodoListItem
            key={todo.id}
            todo={todo}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}
