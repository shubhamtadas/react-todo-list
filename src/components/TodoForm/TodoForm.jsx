import { useState } from "react";
import styles from "./TodoForm.module.css";
import TodoFormFields from "../TodoFormFields/TodoFormFields";
import { PRIORITIES, PRIORITY_DEFAULT } from "../../constants/priorities";

export function TodoForm({onCreate}) {
  const [showAllFields, setShowAllFields] = useState(true);

  function handleCreate(event) {
    event.preventDefault();
    let { elements } = event.target;
    if (elements.name.value === "") return;
    let task = {
      name: elements.name?.value,
      description: elements.description?.value ?? "",
      deadline: elements.deadline?.value ?? "",
      priority: elements.priority?.value ?? PRIORITY_DEFAULT,
      completed: false,
    };

    onCreate(task);
    event.target.reset();
  }

  return (
    <section>
      <h3 className={styles.Title}>
        New To-Do
        <button onClick={() => setShowAllFields(!showAllFields)}>
          {showAllFields ? "Hide" : "Show"} all fields
        </button>
      </h3>
      <form className={styles.Form} onSubmit={handleCreate}>
        <TodoFormFields showAllFields={showAllFields} />
        <input style={{ cursor: "pointer" }} type="submit" value="Add" />
      </form>
    </section>
  );
}
